import { House, Settings, ShoppingBag, Users } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@soraui/react";

const pages = [
  { title: "Home", icon: House },
  { title: "Orders", icon: ShoppingBag },
  { title: "Customers", icon: Users },
  { title: "Settings", icon: Settings },
];

export default function SidebarBasicExample() {
  return (
    <SidebarProvider style={{ minHeight: "24rem" }}>
      <Sidebar collapsible="icon" style={{ height: "24rem" }}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <Avatar size="sm">
                  <AvatarFallback>KS</AvatarFallback>
                </Avatar>
                <span>Kopi Senja</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Shop</SidebarGroupLabel>
            <SidebarMenu>
              {pages.map(({ title, icon: Icon }, index) => (
                <SidebarMenuItem key={title}>
                  <SidebarMenuButton
                    asChild
                    isActive={index === 0}
                    tooltip={title}
                  >
                    <a href={`#${title.toLowerCase()}`}>
                      <Icon size={16} />
                      <span>{title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.75rem",
            borderBottom: "1px solid var(--ui-border)",
          }}
        >
          <SidebarTrigger /> Home
        </header>
        <div style={{ padding: "1rem" }}>Your page goes here.</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
