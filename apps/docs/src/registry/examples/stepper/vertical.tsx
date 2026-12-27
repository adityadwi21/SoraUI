import { Stepper, StepperItem } from "@soraui/react";

export default function StepperVerticalExample() {
  return (
    <Stepper orientation="vertical" style={{ width: "auto" }}>
      <StepperItem step={1} completed>
        Order received
      </StepperItem>
      <StepperItem step={2} active>
        Packing
      </StepperItem>
      <StepperItem step={3}>Handed to courier</StepperItem>
    </Stepper>
  );
}
