import { ChevronRight, MapPin, CreditCard, Bell, HelpCircle, Settings, LogOut } from 'lucide-react';

export function ProfileTab() {
  const menuItems = [
    {
      icon: MapPin,
      label: 'Delivery Address',
      value: '123 Main St, Apt 4B',
      color: '#007AFF',
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      value: '2 cards saved',
      color: '#34C759',
    },
    {
      icon: Bell,
      label: 'Notifications',
      value: 'Enabled',
      color: '#FF9500',
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      value: null,
      color: '#5856D6',
    },
    {
      icon: Settings,
      label: 'Settings',
      value: null,
      color: '#8E8E93',
    },
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background z-10 pt-safe pb-4 px-4">
        <h1 className="text-2xl font-semibold mt-2">Profile</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24">
        <div className="bg-card rounded-2xl p-6 mb-4 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center text-primary-foreground text-2xl font-semibold">
              JD
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-1">John Doe</h2>
              <p className="text-muted-foreground text-sm">john.doe@email.com</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
            <div className="text-center">
              <div className="font-semibold text-lg">24</div>
              <div className="text-xs text-muted-foreground">Orders</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-lg">12</div>
              <div className="text-xs text-muted-foreground">Lists</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-lg">38</div>
              <div className="text-xs text-muted-foreground">Favorites</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl overflow-hidden shadow-sm mb-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 p-4 active:bg-secondary/50 transition-colors ${
                  index !== menuItems.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">{item.label}</div>
                  {item.value && (
                    <div className="text-sm text-muted-foreground">{item.value}</div>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            );
          })}
        </div>

        <button className="w-full flex items-center justify-center gap-2 bg-destructive/10 text-destructive py-4 rounded-2xl font-medium active:scale-95 transition-transform">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Version 1.0.0 • Made with ❤️
        </p>
      </div>
    </div>
  );
}
