import {
  Package,
  TrendingUp,
  TrendingDown,
  Archive,
  ShoppingBag,
  Play,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Tổng quan hệ thống quản lý kho</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tổng sản phẩm"
          value="1,234"
          icon={Package}
          trend={{ value: "12%", isPositive: true }}
          variant="default"
        />
        <StatCard
          title="Sản phẩm trong kho"
          value="856"
          icon={Archive}
          trend={{ value: "5%", isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Nhập kho (tháng)"
          value="234"
          icon={TrendingUp}
          trend={{ value: "8%", isPositive: true }}
          variant="default"
        />
        <StatCard
          title="Xuất kho (tháng)"
          value="189"
          icon={TrendingDown}
          trend={{ value: "3%", isPositive: false }}
          variant="warning"
        />
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-shopee/20 transition-smooth hover:shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Shopee</CardTitle>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-shopee/10 text-shopee">
                <ShoppingBag className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sản phẩm</span>
              <span className="font-semibold text-foreground">234</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Đơn hàng (tháng)</span>
              <span className="font-semibold text-foreground">89</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Đồng bộ lần cuối</span>
              <span className="text-sm text-muted-foreground">
                10 phút trước
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-tiktok/20 transition-smooth hover:shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">TikTok Shop</CardTitle>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tiktok/10 text-tiktok">
                <Play className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sản phẩm</span>
              <span className="font-semibold text-foreground">187</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Đơn hàng (tháng)</span>
              <span className="font-semibold text-foreground">67</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Đồng bộ lần cuối</span>
              <span className="text-sm text-muted-foreground">
                5 phút trước
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 transition-smooth hover:shadow-lg">
          <h3 className="text-xl font-semibold text-card-foreground mb-4">
            Hoạt động gần đây
          </h3>
          <div className="space-y-4">
            {[
              {
                action: "Nhập kho",
                product: "Laptop Dell XPS 13",
                quantity: 50,
                time: "2 giờ trước",
              },
              {
                action: "Xuất kho",
                product: 'Màn hình Samsung 27"',
                quantity: 25,
                time: "4 giờ trước",
              },
              {
                action: "Nhập kho",
                product: "Chuột Logitech MX Master",
                quantity: 100,
                time: "1 ngày trước",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg transition-smooth hover:bg-muted"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">
                    {activity.product}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {activity.action} • {activity.quantity} sản phẩm
                  </p>
                </div>
                <span className="text-sm text-muted-foreground">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 transition-smooth hover:shadow-lg">
          <h3 className="text-xl font-semibold text-card-foreground mb-4">
            Sản phẩm sắp hết
          </h3>
          <div className="space-y-4">
            {[
              {
                name: "USB Kingston 32GB",
                current: 15,
                min: 50,
                status: "critical",
              },
              {
                name: "Tai nghe Sony WH-1000XM4",
                current: 42,
                min: 50,
                status: "warning",
              },
              {
                name: "Bàn phím Keychron K2",
                current: 58,
                min: 100,
                status: "warning",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Tồn kho: {item.current} / Tối thiểu: {item.min}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.status === "critical"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-warning/10 text-warning"
                  }`}
                >
                  {item.status === "critical" ? "Rất thấp" : "Thấp"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
