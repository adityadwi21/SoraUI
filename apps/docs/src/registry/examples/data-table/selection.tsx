import { useState } from "react";
import { DataTable, Typography } from "@soraui/react";

export default function DataTableSelection() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "0.75rem",
        width: "100%",
      }}
    >
      <DataTable
        selectable
        searchable={false}
        getRowId={(row) => row.email}
        onSelectionChange={(rows) => setCount(rows.length)}
        columns={[
          { accessorKey: "name", header: "Name", sortable: true },
          { accessorKey: "email", header: "Email" },
        ]}
        data={MEMBERS}
      />
      <Typography variant="muted" aria-live="polite">
        {count} of {MEMBERS.length} selected
      </Typography>
    </div>
  );
}

const MEMBERS = [
  { name: "Rina Wulandari", email: "rina@kopi.example" },
  { name: "Bagus Pratama", email: "bagus@kopi.example" },
  { name: "Made Ariani", email: "made@kopi.example" },
];
