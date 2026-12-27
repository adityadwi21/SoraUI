import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@soraui/react";

export default function CarouselOrientationExample() {
  return (
    <Carousel
      orientation="vertical"
      aria-label="Steps"
      style={{ width: "16rem", marginBlock: "3rem" }}
    >
      <CarouselContent style={{ height: "9rem" }}>
        {["Grind", "Bloom", "Pour", "Serve"].map((step) => (
          <CarouselItem key={step}>
            <Card style={{ height: "100%" }}>
              <CardContent
                style={{
                  display: "grid",
                  placeItems: "center",
                  height: "100%",
                  fontSize: "1.25rem",
                }}
              >
                {step}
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
