import { useState } from "react";
import { ShoppingBag, Play, RefreshCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const Integrations = () => {
  const [shopeeConnected, setShopeeConnected] = useState(false);
  const [tiktokConnected, setTiktokConnected] = useState(false);

  const handleConnect = (platform: string) => {
    toast.success(`Đang kết nối với ${platform}...`, {
      description: "Vui lòng đợi trong giây lát",
    });
    setTimeout(() => {
      if (platform === "Shopee") setShopeeConnected(true);
      if (platform === "TikTok Shop") setTiktokConnected(true);
      toast.success(`Kết nối ${platform} thành công!`);
    }, 2000);
  };

  const handleSync = (platform: string) => {
    toast.info(`Đồng bộ dữ liệu từ ${platform}...`, {
      description: "Quá trình này có thể mất vài phút",
    });
    // TODO: Implement actual sync
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Tích hợp nền tảng</h1>
        <p className="text-muted-foreground">Kết nối và đồng bộ với Shopee & TikTok Shop</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shopee Integration */}
        <Card className="border-2 border-shopee/20 transition-smooth hover:shadow-lg hover:border-shopee/40">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-shopee">
                  <ShoppingBag className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Shopee
                    {shopeeConnected && (
                      <Badge className="bg-success/10 text-success hover:bg-success/20">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Đã kết nối
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>Đồng bộ sản phẩm và đơn hàng từ Shopee</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {!shopeeConnected ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="shopee-partner-id">Partner ID</Label>
                  <Input id="shopee-partner-id" placeholder="Nhập Partner ID" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shopee-partner-key">Partner Key</Label>
                  <Input id="shopee-partner-key" type="password" placeholder="Nhập Partner Key" />
                </div>
                <Button
                  onClick={() => handleConnect("Shopee")}
                  className="w-full bg-shopee hover:bg-shopee/90 text-shopee-foreground"
                >
                  Kết nối Shopee
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Sản phẩm đã đồng bộ</p>
                    <p className="text-2xl font-bold text-shopee">234</p>
                  </div>
                  <Button
                    onClick={() => handleSync("Shopee")}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <RefreshCcw className="h-4 w-4" />
                    Đồng bộ
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>Đồng bộ lần cuối: 10 phút trước</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* TikTok Shop Integration */}
        <Card className="border-2 border-tiktok/20 transition-smooth hover:shadow-lg hover:border-tiktok/40">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-tiktok">
                  <Play className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    TikTok Shop
                    {tiktokConnected && (
                      <Badge className="bg-success/10 text-success hover:bg-success/20">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Đã kết nối
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>Đồng bộ sản phẩm và đơn hàng từ TikTok Shop</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {!tiktokConnected ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tiktok-app-key">App Key</Label>
                  <Input id="tiktok-app-key" placeholder="Nhập App Key" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tiktok-app-secret">App Secret</Label>
                  <Input id="tiktok-app-secret" type="password" placeholder="Nhập App Secret" />
                </div>
                <Button
                  onClick={() => handleConnect("TikTok Shop")}
                  className="w-full bg-tiktok hover:bg-tiktok/90 text-tiktok-foreground"
                >
                  Kết nối TikTok Shop
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Sản phẩm đã đồng bộ</p>
                    <p className="text-2xl font-bold text-tiktok">187</p>
                  </div>
                  <Button
                    onClick={() => handleSync("TikTok Shop")}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <RefreshCcw className="h-4 w-4" />
                    Đồng bộ
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>Đồng bộ lần cuối: 5 phút trước</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sync History */}
      <Card className="border-border transition-smooth hover:shadow-lg">
        <CardHeader>
          <CardTitle>Lịch sử đồng bộ</CardTitle>
          <CardDescription>Các lần đồng bộ gần đây từ các nền tảng</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="shopee">Shopee</TabsTrigger>
              <TabsTrigger value="tiktok">TikTok Shop</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="space-y-4 mt-4">
              {[
                { platform: "Shopee", type: "Sản phẩm", count: 234, status: "success", time: "10 phút trước" },
                { platform: "TikTok Shop", type: "Sản phẩm", count: 187, status: "success", time: "15 phút trước" },
                { platform: "Shopee", type: "Đơn hàng", count: 45, status: "success", time: "1 giờ trước" },
              ].map((log, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg transition-smooth hover:bg-muted"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        log.platform === "Shopee" ? "bg-shopee/10 text-shopee" : "bg-tiktok/10 text-tiktok"
                      }`}
                    >
                      {log.platform === "Shopee" ? (
                        <ShoppingBag className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {log.platform} - {log.type}
                      </p>
                      <p className="text-sm text-muted-foreground">{log.count} mục đã đồng bộ</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-success/10 text-success hover:bg-success/20">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      Thành công
                    </Badge>
                    <span className="text-sm text-muted-foreground">{log.time}</span>
                  </div>
                </div>
              ))}
            </TabsContent>
            <TabsContent value="shopee">
              <div className="text-center py-8 text-muted-foreground">
                Lọc theo Shopee...
              </div>
            </TabsContent>
            <TabsContent value="tiktok">
              <div className="text-center py-8 text-muted-foreground">
                Lọc theo TikTok Shop...
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="border-warning/20 bg-warning/5">
        <CardContent className="flex items-start gap-4 pt-6">
          <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-medium text-foreground mb-1">Lưu ý bảo mật</p>
            <p className="text-sm text-muted-foreground">
              API keys của bạn được mã hóa và lưu trữ an toàn trong Lovable Cloud. Chúng tôi không bao giờ
              chia sẻ thông tin này với bên thứ ba.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Integrations;
