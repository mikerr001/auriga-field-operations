import { Link, useLocation } from "wouter";
import { 
  Activity, 
  ShieldAlert, 
  Server, 
  Users, 
  MapPin, 
  CalendarDays, 
  MessageSquare, 
  CheckCircle, 
  Stethoscope, 
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navigation = [
  { name: "Dashboard", href: "/", icon: Activity, group: "Operations" },
  { name: "Deployments", href: "/deployments", icon: Server, group: "Operations" },
  { name: "Incidents", href: "/incidents", icon: ShieldAlert, group: "Operations" },
  
  { name: "Devices", href: "/devices", icon: Server, group: "Field" },
  { name: "Testers", href: "/testers", icon: Users, group: "Field" },
  { name: "Sessions", href: "/sessions", icon: CalendarDays, group: "Field" },
  { name: "Environments", href: "/environments", icon: MapPin, group: "Field" },
  
  { name: "Feedback", href: "/feedback", icon: MessageSquare, group: "Data" },
  { name: "Readiness", href: "/readiness", icon: CheckCircle, group: "Data" },
  { name: "Diagnostics", href: "/diagnostics", icon: Stethoscope, group: "Data" },
];

function NavLinks() {
  const [location] = useLocation();

  const groups = Array.from(new Set(navigation.map(n => n.group)));

  return (
    <div className="flex flex-col gap-6 w-full">
      {groups.map(group => (
        <div key={group} className="flex flex-col gap-1">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
            {group}
          </div>
          {navigation.filter(n => n.group === group).map((item) => (
            <Link key={item.name} href={item.href} className="w-full">
              <Button
                variant={location === item.href ? "secondary" : "ghost"}
                className="w-full justify-start font-mono text-sm"
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar for desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <span className="font-bold text-lg font-mono text-primary">AURIGA // OPS</span>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4">
          <NavLinks />
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-card flex items-center px-4 z-50 justify-between">
        <span className="font-bold font-mono text-primary">AURIGA // OPS</span>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 pt-16">
            <NavLinks />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:pl-0 pt-16 md:pt-0 overflow-auto">
        {children}
      </main>
    </div>
  );
}
