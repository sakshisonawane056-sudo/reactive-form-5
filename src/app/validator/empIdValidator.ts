import { AbstractControl, ValidationErrors } from "@angular/forms";

export class EmpIdValidator {

  static inEmpIdValid(control: AbstractControl): ValidationErrors | null {

    const val: string = control.value as string;

    if (!val) {
      return null;
    }

    const regExp = /^[A-Z]\d{3}$/;

    const isValid = regExp.test(val);

    if (isValid) {
      return null;
    } else {
      return {
        inValidEmpId: 'Invalid Emp Id (E123)'
      };
    }
  }
}