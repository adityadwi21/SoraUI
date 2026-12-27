import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@soraui/react";

export default function CarouselBasicExample() {
  return (
    <Carousel
      aria-label="Slides"
      style={{ maxWidth: "18rem", marginInline: "3rem" }}
    >
      <CarouselContent>
        {[1, 2, 3, 4, 5].map((number) => (
          <CarouselItem key={number}>
            <Card>
              <CardContent
                style={{
                  display: "grid",
                  placeItems: "center",
                  aspectRatio: "1",
                  fontSize: "2.5rem",
                  fontWeight: 600,
                }}
              >
                {number}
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
