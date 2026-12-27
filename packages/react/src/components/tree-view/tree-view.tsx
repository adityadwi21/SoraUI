import {
  forwardRef,
  useId,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { ChevronDown, ChevronRight } from "../../utils/icons";
import { useDirection } from "@soraui/hooks";
import { chain } from "../../utils/events";
import type { TreeViewProps, TreeItemData } from "./tree-view.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

function hasItem(items: TreeItemData[], id: string | null): boolean {
  return items.some(
    (item) => item.id === id || hasItem(item.children ?? [], id),
  );
}

function TreeItemNode({
  node,
  activeId,
  onActivate,
  onSelectNode,
}: {
  node: TreeItemData;
  /** The one item that is in the tab order */
  activeId: string | undefined;
  onActivate: (id: string) => void;
  onSelectNode?: ((n: TreeItemData) => void) | undefined;
}) {
  const [expanded, setExpanded] = useState(false);
  const labelId = useId();
  const { resolveArrowKey } = useDirection();
  const hasChildren = node.children && node.children.length > 0;

  const select = () => {
    if (hasChildren) setExpanded(!expanded);
    onSelectNode?.(node);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLLIElement>) => {
    if (e.target !== e.currentTarget) return;
    const direction = resolveArrowKey(e);
    if (direction === "next" && hasChildren) {
      e.preventDefault();
      if (!expanded) setExpanded(true);
      else
        e.currentTarget
          .querySelector<HTMLElement>('[role="treeitem"]')
          ?.focus();
    } else if (direction === "prev") {
      e.preventDefault();
      if (hasChildren && expanded) setExpanded(false);
      else
        e.currentTarget.parentElement
          ?.closest<HTMLElement>('[role="treeitem"]')
          ?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select();
    }
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    // Safari does not focus the item on its own
    e.currentTarget.parentElement?.focus({ preventScroll: true });
    select();
  };

  return (
    <li
      role="treeitem"
      aria-expanded={hasChildren ? expanded : undefined}
      aria-labelledby={labelId}
      tabIndex={node.id === activeId ? 0 : -1}
      onFocus={(e) => {
        if (e.target === e.currentTarget) onActivate(node.id);
      }}
      onKeyDown={handleKeyDown}
      className="sora-tree-view__item"
    >
      <div className="sora-tree-view__node" onClick={handleClick}>
        {hasChildren ? (
          <span
            className="sora-tree-view__arrow"
            aria-hidden="true"
            style={{ display: "inline-flex", alignItems: "center" }}
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        ) : (
          <span className="sora-tree-view__spacer" />
        )}
        <span id={labelId} className="sora-tree-view__label">
          {node.label}
        </span>
      </div>
      {hasChildren && expanded && (
        <ul role="group" className="sora-tree-view__group">
          {node.children!.map((child) => (
            <TreeItemNode
              key={child.id}
              node={child}
              activeId={activeId}
              onActivate={onActivate}
              onSelectNode={onSelectNode}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export const TreeView = forwardRef<HTMLUListElement, TreeViewProps>(
  ({ items = [], onSelectNode, className, onKeyDown, ...props }, ref) => {
    const [focusedId, setFocusedId] = useState<string | null>(null);
    const activeId = hasItem(items, focusedId) ? focusedId! : items[0]?.id;

    const handleKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
      const visible = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>('[role="treeitem"]'),
      );
      const index = visible.indexOf(e.target as HTMLElement);
      if (index === -1) return;
      let next: HTMLElement | undefined;
      if (e.key === "ArrowDown") next = visible[index + 1];
      else if (e.key === "ArrowUp") next = visible[index - 1];
      else if (e.key === "Home") next = visible[0];
      else if (e.key === "End") next = visible[visible.length - 1];
      else return;
      e.preventDefault();
      next?.focus();
    };

    return (
      <ul
        ref={ref}
        role="tree"
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        className={cx("sora-tree-view", className)}
        {...props}
      >
        {items.map((node) => (
          <TreeItemNode
            key={node.id}
            node={node}
            activeId={activeId}
            onActivate={setFocusedId}
            onSelectNode={onSelectNode}
          />
        ))}
      </ul>
    );
  },
);
TreeView.displayName = "TreeView";
export type { TreeViewProps, TreeItemData };
