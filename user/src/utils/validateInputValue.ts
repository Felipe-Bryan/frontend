import { invalidateInput } from './invalidateInput';

export function validateInputValue(input: HTMLInputElement) {
  const value = input.value.trim();

  if (value === '') {
    invalidateInput(input);

    return;
  }
}
