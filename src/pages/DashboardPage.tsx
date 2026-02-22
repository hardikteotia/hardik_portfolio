import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/authStore";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const { user, updateProfile } = useAuthStore();
  const [orders, setOrders] = useState<any[]>([]);
  const [name, setName] = useState(user?.name || "");

  useEffect(() => {
    api.getOrders().then(setOrders);
  }, []);

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(name);
    toast({ title: "Profile updated" });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-foreground">My Account</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Profile */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Profile</h2>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={user?.email || ""} disabled />
            </div>
            <Button type="submit" size="sm">Save Changes</Button>
          </form>
        </div>

        {/* Orders */}
        <div className="lg:col-span-2 rounded-lg border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Order History</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-4">
                  <div>
                    <p className="font-medium text-foreground">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.date} · {order.items} items</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={order.status === "Delivered" ? "default" : "secondary"}>
                      {order.status}
                    </Badge>
                    <span className="font-semibold text-foreground">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
