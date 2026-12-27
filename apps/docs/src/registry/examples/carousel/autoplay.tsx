import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@soraui/react";

export default function CarouselAutoplayExample() {
  return (
    <Carousel
      loop
      autoPlay={3000}
      aria-label="News"
      style={{ maxWidth: "20rem", marginInline: "3rem" }}
    >
      <CarouselContent>
        {["Open on Sunday", "New summer menu", "Free delivery this week"].map(
          (text) => (
            <CarouselItem key={text}>
              <Card>
                <CardContent
                  style={{
                    display: "grid",
                    placeItems: "center",
                    height: "8rem",
                  }}
                >
                  {text}
                </CardContent>
              </Card>
            </CarouselItem>
          ),
        )}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
