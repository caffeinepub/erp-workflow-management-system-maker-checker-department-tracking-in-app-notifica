# Specification

## Summary
**Goal:** Fix broken print/export actions across modules, enable real Drawing file uploads tied to Sales Orders with RBAC enforcement, and restore BOM module functionality using persisted data with clear user-facing errors.

**Planned changes:**
- Make Print / Export to PDF / Export to Excel generate non-empty, readable outputs across all modules and reporting screens where actions are shown, reflecting the currently displayed table/data.
- Add user-facing messaging when there is no report/data to export (avoid generating empty/invalid files) and show clear English UI errors on export/print failures.
- Fix the Drawing module to allow real local file selection and upload, persist uploaded files, associate them to the correct Sales Order, and enforce Drawing department RBAC with clear errors.
- Ensure Drawing “View” action retrieves the stored file (download or open in new tab when supported) and refresh the drawings list after upload to show new records.
- Fix BOM module pages and actions to use real persisted BOM data (no placeholders), support working create/view/submit/approve flows with maker-checker constraints, and surface backend/action errors in the UI.

**User-visible outcome:** Users can successfully print or export the visible data to PDF/Excel across modules; Drawing users can upload and view real drawing files per Sales Order while non-Drawing users are blocked with clear messages; BOM screens show real BOM data and allow submit/approve workflows with understandable error messages when actions are not allowed.
