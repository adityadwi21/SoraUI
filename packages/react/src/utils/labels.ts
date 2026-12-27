import { useEffect, useState } from "react";

type SetId = (id: string | undefined) => void;

/**
 * Ids of the title and description that are really rendered, so that a dialog
 * never points a screen reader to text that does not exist.
 */
export function useLabelIds() {
  const [titleId, setTitleId] = useState<string>();
  const [descriptionId, setDescriptionId] = useState<string>();
  return { titleId, setTitleId, descriptionId, setDescriptionId };
}

export type LabelIds = ReturnType<typeof useLabelIds>;

/** Announces the id for as long as the element with that id is mounted. */
export function useLabel(id: string, setId: SetId | undefined) {
  useEffect(() => {
    setId?.(id);
    return () => setId?.(undefined);
  }, [id, setId]);
}
