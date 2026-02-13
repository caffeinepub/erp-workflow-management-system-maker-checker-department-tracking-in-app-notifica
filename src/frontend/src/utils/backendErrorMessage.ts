/**
 * Converts backend errors (traps, rejections) into user-friendly English messages.
 * Handles authorization, validation, maker-checker violations, and blob upload errors.
 */
export function getBackendErrorMessage(error: unknown): string {
  if (!error) return 'An unknown error occurred';

  const errorString = error instanceof Error ? error.message : String(error);

  // Authorization errors
  if (errorString.includes('Unauthorized') || errorString.includes('Only')) {
    if (errorString.includes('Store department')) {
      return 'You do not have access to Store actions. Contact an Admin to change your department.';
    }
    if (errorString.includes('Sales department')) {
      return 'You do not have access to Sales actions. Contact an Admin to change your department.';
    }
    if (errorString.includes('Drawing department')) {
      return 'You do not have access to Drawing actions. Contact an Admin to change your department.';
    }
    if (errorString.includes('Purchase department')) {
      return 'You do not have access to Purchase actions. Contact an Admin to change your department.';
    }
    if (errorString.includes('Production department')) {
      return 'You do not have access to Production actions. Contact an Admin to change your department.';
    }
    if (errorString.includes('Admin')) {
      return 'This action requires Admin privileges. Contact an administrator.';
    }
    return 'You do not have permission to perform this action. Contact an Admin.';
  }

  // Maker-checker violations
  if (errorString.includes('Maker-Checker')) {
    return 'You cannot approve your own submission (Maker-Checker policy).';
  }

  // BOM status errors
  if (errorString.includes('must be in') && errorString.includes('status')) {
    if (errorString.includes('Created')) {
      return 'This BOM must be in "Created" status to submit.';
    }
    if (errorString.includes('Submitted')) {
      return 'This BOM must be in "Submitted" status to approve.';
    }
    return 'This action cannot be performed due to the current BOM status.';
  }

  // Validation errors
  if (errorString.includes('not found')) {
    return 'The requested item was not found.';
  }
  if (errorString.includes('already exists')) {
    return 'This item already exists. Please use a different identifier.';
  }
  if (errorString.includes('at least one')) {
    return 'At least one item is required.';
  }

  // Blob upload errors
  if (errorString.includes('upload') || errorString.includes('blob') || errorString.includes('file')) {
    return 'File upload failed. Please check your file and try again.';
  }

  // Generic fallback
  if (errorString.includes('trap')) {
    return 'The operation could not be completed. Please check your input and try again.';
  }

  return errorString || 'An error occurred. Please try again.';
}
