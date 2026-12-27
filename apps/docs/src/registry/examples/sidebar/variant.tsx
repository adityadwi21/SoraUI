import {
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

export default function SidebarVariantExample() {
  return (
    <SidebarProvider style={{ minHeight: "18rem" }}>
      <Sidebar variant="floating" style={{ height: "18rem" }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Library</SidebarGroupLabel>
            <SidebarMenu>
              {["Recent", "Favorites", "Archive"].map((title) => (
                <SidebarMenuItem key={title}>
                  <SidebarMenuButton>{title}</SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div style={{ padding: "1rem" }}>
          <SidebarTrigger />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
