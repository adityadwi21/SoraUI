import { House, ShoppingBag } from "lucide-react";
import {
  DirectionProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@soraui/react";

export default function SidebarRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <SidebarProvider style={{ minHeight: "16rem" }}>
        <Sidebar style={{ height: "16rem" }}>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>المتجر</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <House size={16} />
                    <span>الرئيسية</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <ShoppingBag size={16} />
                    <span>الطلبات</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div style={{ padding: "1rem" }}>
            <SidebarTrigger aria-label="القائمة الجانبية" />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </DirectionProvider>
  );
}
