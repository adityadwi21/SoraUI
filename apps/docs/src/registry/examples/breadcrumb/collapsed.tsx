import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@soraui/react";

export default function BreadcrumbCollapsedExample() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <Dropdown>
            <DropdownTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Show hidden levels"
              >
                <BreadcrumbEllipsis />
              </Button>
            </DropdownTrigger>
            <DropdownContent>
              <DropdownItem>Documentation</DropdownItem>
              <DropdownItem>Navigation</DropdownItem>
            </DropdownContent>
          </Dropdown>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
