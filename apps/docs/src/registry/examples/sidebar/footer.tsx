import { ChevronsUpDown } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@soraui/react";

export default function SidebarFooterExample() {
  return (
    <SidebarProvider style={{ minHeight: "18rem" }}>
      <Sidebar collapsible="none" style={{ height: "18rem" }}>
        <SidebarContent />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Dropdown>
                <DropdownTrigger asChild>
                  <SidebarMenuButton size="lg">
                    <Avatar size="sm">
                      <AvatarFallback>RW</AvatarFallback>
                    </Avatar>
                    <span>Rina Wulandari</span>
                    <ChevronsUpDown size={16} />
                  </SidebarMenuButton>
                </DropdownTrigger>
                <DropdownContent placement="top-start">
                  <DropdownItem>Account</DropdownItem>
                  <DropdownItem>Log out</DropdownItem>
                </DropdownContent>
              </Dropdown>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div style={{ padding: "1rem" }}>Content</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
