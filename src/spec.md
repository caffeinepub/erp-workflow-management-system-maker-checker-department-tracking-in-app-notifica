# Specification

## Summary
**Goal:** Remove the client/customer name field and any display of client/customer name from all Sales Order UI screens while keeping Sales Order creation functional.

**Planned changes:**
- Update the Sales Order Create screen (/sales/create) to no longer render the “Customer Name”/“Client Name” field.
- Adjust create-form validation and submission so a Sales Order can be created without entering any customer/client name, while still using the existing `useCreateSalesOrder` mutation and redirecting to /sales on success.
- Update the Sales Orders list (/sales) to remove any “Customer”/“Client” column and ensure no customer/client name values appear in table rows.
- Update the Sales Order detail view (/sales/$id) to remove the “Customer Name”/“Client Name” row/value from the Order Information section.
- Ensure any remaining validation/error text related to this area stays in English and other Sales Order fields remain unchanged.

**User-visible outcome:** Users can create Sales Orders without providing a customer/client name, and customer/client name is no longer shown on Sales Order create, list, or detail screens.
