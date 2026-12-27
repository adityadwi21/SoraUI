import { useState } from "react";
import {
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@soraui/react";

const people = ["Rina Wulandari", "Budi Santoso", "Sari Lestari"];

export default function CheckboxTableExample() {
  const [selected, setSelected] = useState<string[]>([]);
  const all = selected.length === people.length;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead style={{ width: "2rem" }}>
            <Checkbox
              aria-label="Select everyone"
              checked={all || (selected.length > 0 && "indeterminate")}
              onCheckedChange={() => setSelected(all ? [] : people)}
            />
          </TableHead>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((name) => (
          <TableRow key={name} selected={selected.includes(name)}>
            <TableCell>
              <Checkbox
                aria-label={`Select ${name}`}
                checked={selected.includes(name)}
                onCheckedChange={(checked) =>
                  setSelected(
                    checked
                      ? [...selected, name]
                      : selected.filter((other) => other !== name),
                  )
                }
              />
            </TableCell>
            <TableCell>{name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
