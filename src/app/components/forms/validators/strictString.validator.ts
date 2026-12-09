import { Directive, forwardRef } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";

@Directive({
  selector: '[strictString]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => StrictStringValidator),
      multi: true, // It can be more validation directives
    },
  ],
})
// https://www.tektutorialshub.com/angular/custom-validator-in-template-driven-forms-in-angular/
// Reutilize validator class used in reactive forms: https://jasonwatmore.com/post/2022/12/19/angular-14-template-driven-form-validation-example
// Validator for strings in template driven forms
export class StrictStringValidator implements Validator{
    /**
     * Validates if a String has no spaces and other special characters.
     * @returns Null if is valid. A js object with errors in case input is not valid.
     */
    validate(control: AbstractControl<string>): ValidationErrors | null {
        const validChars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz";
        // If any char in control value is not included in validChars, it is not valid value
        for (let i=0; i < control.value?.length; i++){
            if(!validChars.includes(control.value.charAt(i))){
                return {"strict_string_not_valid": "String must have only letters and no other characters."}
            };
        }                        
        
        // When control.value is valid
        return null;
    }
}