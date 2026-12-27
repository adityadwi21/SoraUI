import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Input,
  Label,
} from "@soraui/react";

export default function CollapsibleSettingsExample() {
  return (
    <Card size="sm" style={{ width: "100%", maxWidth: "320px" }}>
      <CardHeader>
        <CardTitle>Label size</CardTitle>
        <CardDescription>In millimeters.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Input aria-label="Width" defaultValue="100" />
            <Input aria-label="Height" defaultValue="150" />
          </div>
          <CollapsibleContent>
            <div
              style={{ display: "grid", gap: "0.5rem", marginTop: "0.75rem" }}
            >
              <Label htmlFor="label-margin">Margin</Label>
              <Input id="label-margin" defaultValue="4" />
            </div>
          </CollapsibleContent>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" style={{ marginTop: "0.75rem" }}>
              Margin settings
            </Button>
          </CollapsibleTrigger>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
