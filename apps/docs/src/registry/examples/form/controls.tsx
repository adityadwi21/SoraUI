import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField } from "@soraui/react/form";
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
} from "@soraui/react";

const schema = z.object({
  size: z.string().min(1, "Choose a size."),
  cups: z.number().max(8, "We can make up to 8 cups at once."),
  takeaway: z.boolean(),
});

export default function FormControlsExample() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { size: "", cups: 2, takeaway: true },
  });

  return (
    <Form
      form={form}
      onSubmit={() => form.reset()}
      style={{ maxWidth: "26rem" }}
    >
      <FormField control={form.control} name="size" label="Size">
        {({ value, onChange, ref, onBlur, name, ...field }) => (
          <Select
            name={name}
            value={value}
            onValueChange={onChange}
            placeholder="Choose a size"
          >
            <SelectTrigger ref={ref} onBlur={onBlur} {...field}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="large">Large</SelectItem>
            </SelectContent>
          </Select>
        )}
      </FormField>
      <FormField
        control={form.control}
        name="cups"
        label="Cups"
        description={`${form.watch("cups")} cups`}
      >
        {({ value, onChange }) => (
          <Slider
            aria-label="Cups"
            min={1}
            max={12}
            value={value}
            onValueChange={onChange}
          />
        )}
      </FormField>
      <FormField
        control={form.control}
        name="takeaway"
        label="Take away"
        orientation="horizontal"
      >
        {({ value, onChange, ...field }) => (
          <Switch checked={value} onCheckedChange={onChange} {...field} />
        )}
      </FormField>
      <Button type="submit">Order</Button>
    </Form>
  );
}
