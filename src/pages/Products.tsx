import { useState } from "react";
import { Plus, Search, MoreVertical, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const mockProducts = [
  {
    id: 1,
    sku: "LT-001",
    name: "Laptop Dell XPS 13",
    category: "Laptop",
    quantity: 45,
    price: "25,000,000đ",
    status: "in-stock",
  },
  {
    id: 2,
    sku: "MN-002",
    name: 'Màn hình Samsung 27"',
    category: "Màn hình",
    quantity: 78,
    price: "6,500,000đ",
    status: "in-stock",
  },
  {
    id: 3,
    sku: "KB-003",
    name: "Bàn phím Keychron K2",
    category: "Phụ kiện",
    quantity: 58,
    price: "2,100,000đ",
    status: "in-stock",
  },
  {
    id: 4,
    sku: "US-004",
    name: "USB Kingston 32GB",
    category: "Phụ kiện",
    quantity: 15,
    price: "180,000đ",
    status: "low-stock",
  },
  {
    id: 5,
    sku: "HD-005",
    name: "Tai nghe Sony WH-1000XM4",
    category: "Âm thanh",
    quantity: 42,
    price: "7,900,000đ",
    status: "in-stock",
  },
];

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants = {
      "in-stock": {
        label: "Còn hàng",
        className: "bg-success/10 text-success hover:bg-success/20",
      },
      "low-stock": {
        label: "Sắp hết",
        className: "bg-warning/10 text-warning hover:bg-warning/20",
      },
      "out-of-stock": {
        label: "Hết hàng",
        className: "bg-destructive/10 text-destructive hover:bg-destructive/20",
      },
    };
    const variant = variants[status as keyof typeof variants];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Quản lý sản phẩm
          </h1>
          <p className="text-muted-foreground">
            Danh sách và thông tin sản phẩm trong kho
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary-glow transition-smooth shadow-md hover:shadow-lg">
          <Plus className="mr-2 h-4 w-4" />
          Thêm sản phẩm
        </Button>
      </div>

      <div className="flex items-center gap-4 bg-card border border-border rounded-xl p-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm sản phẩm theo tên hoặc SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-input"
          />
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden transition-smooth hover:shadow-lg">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">SKU</TableHead>
              <TableHead className="font-semibold">Tên sản phẩm</TableHead>
              <TableHead className="font-semibold">Danh mục</TableHead>
              <TableHead className="font-semibold text-right">
                Số lượng
              </TableHead>
              <TableHead className="font-semibold text-right">Giá</TableHead>
              <TableHead className="font-semibold">Trạng thái</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow
                key={product.id}
                className="hover:bg-muted/30 transition-smooth"
              >
                <TableCell className="font-medium text-foreground">
                  {product.sku}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {product.name}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {product.category}
                </TableCell>
                <TableCell className="text-right text-foreground">
                  {product.quantity}
                </TableCell>
                <TableCell className="text-right text-foreground">
                  {product.price}
                </TableCell>
                <TableCell>{getStatusBadge(product.status)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="border-border">
                      <DropdownMenuItem className="cursor-pointer">
                        <Edit className="mr-2 h-4 w-4" />
                        Chỉnh sửa
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Xóa
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Products;
