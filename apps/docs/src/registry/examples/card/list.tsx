import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Typography,
} from "@soraui/react";

export default function CardList() {
  const devices = [
    { name: "Pixel 9", place: "Bandung, now" },
    { name: "Chrome on Windows", place: "Jakarta, yesterday" },
  ];

  return (
    <Card style={{ width: "100%", maxWidth: "380px" }}>
      <CardHeader>
        <CardTitle>Signed-in devices</CardTitle>
        <CardDescription>Sign out of any you do not recognize.</CardDescription>
      </CardHeader>
      <CardContent style={{ display: "grid", gap: "1rem" }}>
        {devices.map((device) => (
          <div
            key={device.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <Typography variant="body-sm" style={{ fontWeight: 500 }}>
                {device.name}
              </Typography>
              <Typography variant="muted">{device.place}</Typography>
            </div>
            <Button variant="outline" size="sm">
              Sign out
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
