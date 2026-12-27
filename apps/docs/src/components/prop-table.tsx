import React from "react";
import type { PropDefinition } from "../registry/types";

export interface PropTableProps {
  props: PropDefinition[];
}

function groupByPart(props: PropDefinition[]): [string, PropDefinition[]][] {
  const groups = new Map<string, PropDefinition[]>();
  for (const prop of props) {
    const part = prop.part ?? "";
    groups.set(part, [...(groups.get(part) ?? []), prop]);
  }
  return [...groups];
}

export const PropTable: React.FC<PropTableProps> = ({ props }) => {
  const note = (
    <p className="sora-subtext">
      {props?.length
        ? "Every part also takes the attributes of the HTML element it renders."
        : "No props of its own. Every part takes the attributes of the HTML element it renders."}
    </p>
  );
  if (!props?.length) return note;

  return (
    <>
      {note}
      {groupByPart(props).map(([part, rows]) => (
        <div key={part} className="docs-prop-group">
          {part && (
            <h3 id={`props-${part.toLowerCase()}`} className="sora-doc-h3">
              <span>{part}</span>
            </h3>
          )}
          <div className="docs-prop-wrap">
            <table className="docs-prop-table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((prop) => (
                  <tr key={prop.name}>
                    <td>
                      <code className="docs-prop-name">{prop.name}</code>
                      {prop.required && (
                        <span className="docs-prop-required">required</span>
                      )}
                    </td>
                    <td>
                      <code>{prop.type}</code>
                    </td>
                    <td>
                      {prop.default ? <code>{prop.default}</code> : "None"}
                    </td>
                    <td>{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </>
  );
};
