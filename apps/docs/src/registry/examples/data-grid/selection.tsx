import { useState } from "react";
import { DataGrid, createDataGridColumns } from "@soraui/react/data-grid";
import { Button } from "@soraui/react";

const files = [
  { name: "menu.pdf", size: 240 },
  { name: "logo.svg", size: 12 },
  { name: "prices.csv", size: 36 },
];
const column = createDataGridColumns<(typeof files)[number]>();
const columns = column.columns([
  column.accessor("name", { header: "Name" }),
  column.accessor("size", {
    header: "Size",
    cell: ({ getValue }) => `${getValue()} KB`,
  }),
]);

export default function DataGridSelectionExample() {
  const [selected, setSelected] = useState<typeof files>([]);

  return (
    <div style={{ width: "100%" }}>
      <DataGrid
        data={files}
        columns={columns}
        selectable
        columnMenu={false}
        getRowId={(file) => file.name}
        onSelectionChange={setSelected}
      />
      <Button style={{ marginTop: "0.75rem" }} disabled={selected.length === 0}>
        Download {selected.length} files
      </Button>
    </div>
  );
}
