import {
  Button,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  Typography,
} from "@soraui/react";

export default function NavigationMenuLinks() {
  const pages = [
    {
      title: "Installation",
      text: "Add SoraUI to a project",
      href: "/docs/installation",
    },
    {
      title: "Theming",
      text: "Change colors and corners",
      href: "/docs/theming",
    },
    {
      title: "Components",
      text: "Browse the full list",
      href: "/docs/components",
    },
  ];

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
          <NavigationMenuContent
            style={{
              display: "grid",
              gap: "0.75rem",
              padding: "1rem",
              width: "260px",
            }}
          >
            {pages.map((page) => (
              <a
                key={page.href}
                href={page.href}
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                }}
              >
                <span style={{ fontWeight: 500 }}>{page.title}</span>
                <Typography
                  as="span"
                  variant="muted"
                  style={{ display: "block" }}
                >
                  {page.text}
                </Typography>
              </a>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Button asChild variant="ghost" size="sm">
            <a href="/blocks">Blocks</a>
          </Button>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
