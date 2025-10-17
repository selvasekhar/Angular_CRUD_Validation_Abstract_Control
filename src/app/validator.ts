import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

export class CustomValidators {
  static passwordMatch(control: AbstractControl): ValidationErrors | null {
    // const id = control.get('id');
    
    const title = control.get('title');
    const views = control.get('views');

    if (!title || !views) {
      return null; // Controls not found, no validation needed
    }

    if (title.value == views.value) {
      return { passwordMismatch: true };
    }
    return null;
  }
}