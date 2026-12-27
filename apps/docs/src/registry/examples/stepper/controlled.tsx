import { useState } from "react";
import { Button, Stepper, StepperItem } from "@soraui/react";

export default function StepperControlled() {
  const steps = ["Address", "Payment", "Review"];
  const [step, setStep] = useState(1);

  return (
    <div
      style={{
        display: "grid",
        gap: "1.25rem",
        width: "100%",
        maxWidth: "440px",
      }}
    >
      <Stepper>
        {steps.map((name, index) => (
          <StepperItem
            key={name}
            step={index + 1}
            completed={index + 1 < step}
            active={index + 1 === step}
          >
            {name}
          </StepperItem>
        ))}
      </Stepper>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Button
          variant="outline"
          size="sm"
          disabled={step === 1}
          onClick={() => setStep(step - 1)}
        >
          Back
        </Button>
        <Button
          size="sm"
          disabled={step === steps.length}
          onClick={() => setStep(step + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
