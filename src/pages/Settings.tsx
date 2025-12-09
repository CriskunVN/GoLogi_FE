import { User, Bell, Shield, Database } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Settings = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Cài đặt</h1>
        <p className="text-muted-foreground">Quản lý cấu hình hệ thống</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-border transition-smooth hover:shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <User className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Thông tin tài khoản</CardTitle>
                <CardDescription>Quản lý thông tin cá nhân</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Cập nhật thông tin cá nhân, email và mật khẩu của bạn.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border transition-smooth hover:shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Thông báo</CardTitle>
                <CardDescription>Cấu hình thông báo</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Quản lý cách bạn nhận thông báo về hoạt động kho.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border transition-smooth hover:shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10 text-warning">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Bảo mật</CardTitle>
                <CardDescription>Cài đặt bảo mật</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Cấu hình xác thực hai yếu tố và các tùy chọn bảo mật khác.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border transition-smooth hover:shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Sao lưu & Khôi phục</CardTitle>
                <CardDescription>Quản lý dữ liệu</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Sao lưu và khôi phục dữ liệu hệ thống quản lý kho.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
