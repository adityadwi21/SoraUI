import {
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  DirectionProvider,
} from "@soraui/react";

export default function CarouselRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Carousel
        aria-label="شرائح"
        style={{ maxWidth: "16rem", marginInline: "3rem" }}
      >
        <CarouselContent>
          {["١", "٢", "٣"].map((n) => (
            <CarouselItem key={n}>
              <Card>
                <CardContent
                  style={{
                    display: "grid",
                    placeItems: "center",
                    height: "8rem",
                    fontSize: "2rem",
                  }}
                >
                  {n}
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </DirectionProvider>
  );
}
