import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@soraui/react";

export default function CardImageExample() {
  return (
    <Card
      style={{
        width: "100%",
        maxWidth: "22rem",
        overflow: "hidden",
        paddingTop: 0,
      }}
    >
      <div
        role="img"
        aria-label="Sunrise over a coffee field"
        style={{
          aspectRatio: "16 / 9",
          background:
            "linear-gradient(160deg, var(--ui-primary), var(--ui-accent))",
        }}
      />
      <CardHeader>
        <CardTitle>Harvest season</CardTitle>
        <CardDescription>
          See how the beans get from the field to your cup.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button style={{ width: "100%" }}>Read more</Button>
      </CardFooter>
    </Card>
  );
}
