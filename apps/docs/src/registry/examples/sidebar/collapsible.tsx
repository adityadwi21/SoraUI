import { ChevronDown, LifeBuoy, Send } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@soraui/react";

export default function SidebarCollapsibleExample() {
  return (
    <SidebarProvider style={{ minHeight: "18rem" }}>
      <Sidebar collapsible="none" style={{ height: "18rem" }}>
        <SidebarContent>
          <Collapsible defaultOpen>
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger>
                  Help{" "}
                  <ChevronDown
                    size={14}
                    style={{ marginInlineStart: "auto" }}
                  />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <LifeBuoy size={16} />
                      <span>Support</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Send size={16} />
                      <span>Feedback</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div style={{ padding: "1rem" }}>Content</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
