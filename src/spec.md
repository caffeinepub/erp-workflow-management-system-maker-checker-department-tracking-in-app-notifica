# Specification

## Summary
**Goal:** Fix “entry not happening” issues by ensuring department access is set up up-front, Sales Orders support multiple items, and key module actions persist to the backend with clear permission/error feedback.

**Planned changes:**
- Make Department selection mandatory in first-time Profile Setup (along with Name) so users are assigned a department role before entering department modules.
- Add backend APIs to create and retrieve Sales Orders with a generated Sales Order Number and multiple line items; enforce RBAC (Sales role/Admin) and write Audit Log records for creation.
- Update the Sales Order Create screen to add/remove multiple line items, validate inputs, and submit via the backend API using React Query with success/error messaging.
- Wire Sales Orders Dashboard and Sales Order Detail screens to backend data (list + detail including line items) with basic loading/empty states.
- Replace placeholder/non-persisting “add/create/submit/issue/upload” flows in non-login modules with minimal backend persist-and-list flows, including RBAC, Audit Logs for key actions, and React Query cache invalidation.
- Standardize frontend error handling for unauthorized/trap/validation responses so blocked actions show clear English messages instead of failing silently.

**User-visible outcome:** Users must select a department during profile setup, can create Sales Orders with multiple items that persist and can be viewed in lists/details, and other module “entry” actions reliably save and display records with clear English permission/error feedback when access is blocked.
