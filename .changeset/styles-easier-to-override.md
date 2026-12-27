---
"@soraui/react": minor
---

### Changed

- Component styles no longer use `!important`, except to respect reduced motion and in `DashboardShell`'s menu button. They look the same, but your own CSS can now override the calendar's selected days, the small `AlertDialog`, the destructive `AlertDialogAction` and avatar badges with icons.
- `Skeleton` and the previous and next links of `Pagination` take their default height and layout from the stylesheet instead of inline styles, so a class can change them.
