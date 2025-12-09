import { ArrowDownCircle, ArrowUpCircle, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const mockInventoryMovements = [
  {
    id: 1,
    type: "in",
    product: "Laptop Dell XPS 13",
    quantity: 50,
    date: "2024-12-01",
    reference: "PO-2024-001",
    user: "Nguyễn Văn A",
  },
  {
    id: 2,
    type: "out",
    product: 'Màn hình Samsung 27"',
    quantity: 25,
    date: "2024-12-01",
    reference: "SO-2024-045",
    user: "Trần Thị B",
  },
  {
    id: 3,
    type: "in",
    product: "Chuột Logitech MX Master",
    quantity: 100,
    date: "2024-11-30",
    reference: "PO-2024-002",
    user: "Nguyễn Văn A",
  },
  {
    id: 4,
    type: "out",
    product: "USB Kingston 32GB",
    quantity: 150,
    date: "2024-11-30",
    reference: "SO-2024-046",
    user: "Lê Văn C",
  },
  {
    id: 5,
    type: "in",
    product: "Tai nghe Sony WH-1000XM4",
    quantity: 30,
    date: "2024-11-29",
    reference: "PO-2024-003",
    user: "Trần Thị B",
  },
];

const Inventory = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Nhập/Xuất kho
          </h1>
          <p className="text-muted-foreground">
            Lịch sử giao dịch nhập xuất sản phẩm
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-success hover:bg-success/90 text-success-foreground transition-smooth shadow-md hover:shadow-lg">
            <ArrowDownCircle className="mr-2 h-4 w-4" />
            Nhập kho
          </Button>
          <Button className="bg-warning hover:bg-warning/90 text-warning-foreground transition-smooth shadow-md hover:shadow-lg">
            <ArrowUpCircle className="mr-2 h-4 w-4" />
            Xuất kho
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 transition-smooth hover:shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">
              Tổng nhập (tháng này)
            </h3>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10 text-success">
              <ArrowDownCircle className="h-6 w-6" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground mb-2">234</p>
          <p className="text-sm text-muted-foreground">Giao dịch nhập kho</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 transition-smooth hover:shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">
              Tổng xuất (tháng này)
            </h3>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10 text-warning">
              <ArrowUpCircle className="h-6 w-6" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground mb-2">189</p>
          <p className="text-sm text-muted-foreground">Giao dịch xuất kho</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden transition-smooth hover:shadow-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-semibold text-card-foreground">
            Lịch sử giao dịch
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Loại</TableHead>
              <TableHead className="font-semibold">Sản phẩm</TableHead>
              <TableHead className="font-semibold text-right">
                Số lượng
              </TableHead>
              <TableHead className="font-semibold">Ngày</TableHead>
              <TableHead className="font-semibold">Mã tham chiếu</TableHead>
              <TableHead className="font-semibold">Người thực hiện</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockInventoryMovements.map((movement) => (
              <TableRow
                key={movement.id}
                className="hover:bg-muted/30 transition-smooth"
              >
                <TableCell>
                  {movement.type === "in" ? (
                    <Badge className="bg-success/10 text-success hover:bg-success/20">
                      <ArrowDownCircle className="mr-1 h-3 w-3" />
                      Nhập
                    </Badge>
                  ) : (
                    <Badge className="bg-warning/10 text-warning hover:bg-warning/20">
                      <ArrowUpCircle className="mr-1 h-3 w-3" />
                      Xuất
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {movement.product}
                </TableCell>
                <TableCell className="text-right text-foreground">
                  {movement.quantity}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {movement.date}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm text-muted-foreground">
                  {movement.reference}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {movement.user}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Inventory;
