import { Home, Users, ShoppingBasket, Shield, Mail, Sprout } from "lucide-react";
import { useLocation, Link } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { LoginDialog } from "@/components/login-dialog";

const navItems = [
  { title: "Home", url: "/", icon: Home },
  { title: "Farmers", url: "/farmers", icon: Users },
  { title: "Customers", url: "/customers", icon: ShoppingBasket },
  { title: "Admin", url: "/admin", icon: Shield },
  { title: "Contact Us", url: "/contact", icon: Mail },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
          <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary">
            <Sprout className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-base font-semibold tracking-tight">FarmConnect</h2>
            <p className="text-xs text-muted-foreground">Fresh from farm</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                  >
                    <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s/g, "-")}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <LoginDialog />
      </SidebarFooter>
    </Sidebar>
  );
}
