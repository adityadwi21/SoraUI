import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@soraui/react";

export default function CarouselSizeExample() {
  return (
    <Carousel
      aria-label="Products"
      style={{ maxWidth: "24rem", marginInline: "3rem" }}
    >
      <CarouselContent>
        {[
          "Morning blend",
          "House espresso",
          "Decaf",
          "Cold brew",
          "Single origin",
          "Paper filters",
        ].map((name) => (
          <CarouselItem key={name} style={{ flexBasis: "50%" }}>
            <Card size="sm">
              <CardContent
                style={{
                  display: "grid",
                  placeItems: "center",
                  height: "7rem",
                  textAlign: "center",
                }}
              >
                {name}
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
