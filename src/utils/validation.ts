import type { TaskFormValues, ValidationErrors } from '../types/task';

export function validateTaskForm(values: TaskFormValues): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!values.title.trim()) {
    errors.title = 'Title is required.';
  } else if (values.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  } else if (values.title.trim().length > 100) {
    errors.title = 'Title must be 100 characters or fewer.';
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.';
  } else if (values.description.trim().length > 500) {
    errors.description = 'Description must be 500 characters or fewer.';
  }

  return errors;
}

export function isFormValid(errors: ValidationErrors): boolean {
  return Object.keys(errors).length === 0;
}
