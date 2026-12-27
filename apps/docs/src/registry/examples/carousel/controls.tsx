import {
  Button,
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@soraui/react";

function Dots() {
  const { index, count, scrollTo } = useCarousel();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "0.25rem",
        marginTop: "0.75rem",
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <Button
          key={i}
          size="sm"
          variant={i === index ? "primary" : "ghost"}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === index}
          onClick={() => scrollTo(i)}
        >
          {i + 1}
        </Button>
      ))}
    </div>
  );
}

export default function CarouselControlsExample() {
  return (
    <Carousel aria-label="Tips" style={{ maxWidth: "20rem" }}>
      <CarouselContent>
        {["Use fresh water.", "Weigh the coffee.", "Rinse the filter."].map(
          (tip) => (
            <CarouselItem key={tip}>
              <Card>
                <CardContent
                  style={{
                    display: "grid",
                    placeItems: "center",
                    height: "8rem",
                  }}
                >
                  {tip}
                </CardContent>
              </Card>
            </CarouselItem>
          ),
        )}
      </CarouselContent>
      <Dots />
    </Carousel>
  );
}
