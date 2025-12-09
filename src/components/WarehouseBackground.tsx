import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Environment, Grid, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

// Robot Component (AGV)
const Robot = ({ 
  startPosition, 
  endPosition, 
  color, 
  speed, 
  offset 
}: { 
  startPosition: [number, number, number], 
  endPosition: [number, number, number], 
  color: string, 
  speed: number, 
  offset: number 
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const packageRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      const cycleDuration = 10 / speed;
      const cycle = (time + offset) % cycleDuration;
      const progress = cycle / cycleDuration;
      
      let targetPos = new THREE.Vector3();
      let lookAtPos = new THREE.Vector3();
      
      const start = new THREE.Vector3(...startPosition);
      const end = new THREE.Vector3(...endPosition);

      if (progress < 0.4) {
        // Moving to End
        const t = progress / 0.4;
        const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        targetPos.lerpVectors(start, end, ease);
        lookAtPos.copy(end);
      } else if (progress < 0.5) {
        // Waiting at End
        targetPos.copy(end);
        lookAtPos.copy(end);
        if (packageRef.current) {
             packageRef.current.position.y = 0.5 + Math.sin((progress - 0.4) * Math.PI * 20) * 0.05;
        }
      } else if (progress < 0.9) {
        // Moving to Start
        const t = (progress - 0.5) / 0.4;
        const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        targetPos.lerpVectors(end, start, ease);
        lookAtPos.copy(start);
      } else {
        // Waiting at Start
        targetPos.copy(start);
        lookAtPos.copy(start);
        if (packageRef.current) {
            packageRef.current.position.y = 0.5 + Math.sin((progress - 0.9) * Math.PI * 20) * 0.05;
       }
      }

      groupRef.current.position.copy(targetPos);
      
      const targetRotation = new THREE.Matrix4().lookAt(
        groupRef.current.position,
        lookAtPos,
        new THREE.Vector3(0, 1, 0)
      );
      const targetQuaternion = new THREE.Quaternion().setFromRotationMatrix(targetRotation);
      groupRef.current.quaternion.slerp(targetQuaternion, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={startPosition}>
      {/* AGV Body */}
      <Box args={[0.8, 0.2, 0.8]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#222" roughness={0.5} metalness={0.8} />
      </Box>
      {/* LED Strip */}
      <Box args={[0.82, 0.05, 0.82]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </Box>
      
      {/* Package */}
      <Box ref={packageRef} args={[0.6, 0.6, 0.6]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color={color} roughness={0.2} />
      </Box>
    </group>
  );
};

// Static Rack Component
const Rack = ({ position }: { position: [number, number, number] }) => {
  return (
    <group position={position}>
      {/* Vertical posts */}
      <Box args={[0.1, 4, 0.1]} position={[-1, 2, -1]}><meshStandardMaterial color="#444" metalness={0.6} /></Box>
      <Box args={[0.1, 4, 0.1]} position={[1, 2, -1]}><meshStandardMaterial color="#444" metalness={0.6} /></Box>
      <Box args={[0.1, 4, 0.1]} position={[-1, 2, 1]}><meshStandardMaterial color="#444" metalness={0.6} /></Box>
      <Box args={[0.1, 4, 0.1]} position={[1, 2, 1]}><meshStandardMaterial color="#444" metalness={0.6} /></Box>
      
      {/* Shelves */}
      <Box args={[2.1, 0.05, 2.1]} position={[0, 1, 0]}><meshStandardMaterial color="#333" metalness={0.5} /></Box>
      <Box args={[2.1, 0.05, 2.1]} position={[0, 2.5, 0]}><meshStandardMaterial color="#333" metalness={0.5} /></Box>
      <Box args={[2.1, 0.05, 2.1]} position={[0, 3.8, 0]}><meshStandardMaterial color="#333" metalness={0.5} /></Box>

      {/* Stored packages */}
      <Box args={[0.5, 0.5, 0.5]} position={[-0.5, 1.3, -0.5]}><meshStandardMaterial color="#d4a373" /></Box>
      <Box args={[0.5, 0.5, 0.5]} position={[0.5, 1.3, 0.5]}><meshStandardMaterial color="#a3b18a" /></Box>
      <Box args={[0, 0.5, 0]} position={[0, 2.8, 0]}><meshStandardMaterial color="#e07a5f" /></Box>
    </group>
  );
};

const WarehouseScene = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <spotLight position={[-10, 15, -5]} angle={0.4} penumbra={1} intensity={1.5} castShadow />
      
      <Environment preset="city" />

      {/* Floor Grid */}
      <Grid 
        position={[0, -0.1, 0]} 
        args={[30, 30]} 
        cellSize={1} 
        cellThickness={0.5} 
        cellColor="#444" 
        sectionSize={5} 
        sectionThickness={1} 
        sectionColor="#666" 
        fadeDistance={40} 
        fadeStrength={1}
      />

      {/* Racks Layout */}
      <group position={[-6, 0, 0]}>
        <Rack position={[0, 0, -6]} />
        <Rack position={[0, 0, -3]} />
        <Rack position={[0, 0, 0]} />
        <Rack position={[0, 0, 3]} />
        <Rack position={[0, 0, 6]} />
      </group>

      <group position={[6, 0, 0]}>
        <Rack position={[0, 0, -6]} />
        <Rack position={[0, 0, -3]} />
        <Rack position={[0, 0, 0]} />
        <Rack position={[0, 0, 3]} />
        <Rack position={[0, 0, 6]} />
      </group>

      {/* Robots */}
      {/* Central aisle traffic */}
      <Robot startPosition={[0, 0, -10]} endPosition={[0, 0, 10]} color="#3b82f6" speed={2} offset={0} />
      <Robot startPosition={[0, 0, 10]} endPosition={[0, 0, -10]} color="#ef4444" speed={2} offset={5} />
      
      {/* Cross traffic - Adjusted to avoid racks (z=1.5 and z=-1.5) */}
      <Robot startPosition={[-10, 0, 1.5]} endPosition={[10, 0, 1.5]} color="#10b981" speed={1.5} offset={2} />
      <Robot startPosition={[10, 0, -1.5]} endPosition={[-10, 0, -1.5]} color="#f59e0b" speed={1.5} offset={7} />

      {/* Delivery to racks - Adjusted */}
      <Robot startPosition={[-2, 0, -4.5]} endPosition={[-4, 0, -4.5]} color="#8b5cf6" speed={1} offset={1} />
      <Robot startPosition={[2, 0, 4.5]} endPosition={[4, 0, 4.5]} color="#ec4899" speed={1} offset={3} />


      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={0.3} 
        maxPolarAngle={Math.PI / 2 - 0.1} 
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
};

const WarehouseBackground = ({ className }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 bg-zinc-950 ${className}`}>
      <Canvas shadows camera={{ position: [12, 10, 12], fov: 40 }}>
        <WarehouseScene />
        <fog attach="fog" args={['#09090b', 10, 40]} />
      </Canvas>
      <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]" />
    </div>
  );
};

export default WarehouseBackground;
