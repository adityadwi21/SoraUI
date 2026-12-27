import {
  DirectionProvider,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@soraui/react";

export default function NavigationMenuRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>المنتجات</NavigationMenuTrigger>
            <NavigationMenuContent>
              <a
                href="#coffee"
                style={{
                  display: "block",
                  padding: "0.75rem",
                  color: "inherit",
                }}
              >
                القهوة
              </a>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </DirectionProvider>
  );
}
