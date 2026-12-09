import { Directive, forwardRef } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";
import { StrictStringValidator } from "./strictString.validator";

@Directive({
  selector: '[phone]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => PhoneValidator),
      multi: true, // It can be more validation directives
    },
  ],
})
// Validator for phone number in template driven forms.
export class PhoneValidator implements Validator{
    /**
     * Validates if a String has no spaces and other special characters.
     * @returns Null if is valid. A js object with errors in case input is not valid.
     */
    validate(control: AbstractControl): ValidationErrors | null {
        // https://www.w3schools.com/js/js_regexp.asp
        // https://www.freecodecamp.org/espanol/news/expresiones-regulares-regex-en-javascript-manual-para-principiantes/
        // Literal always "+" at the begining -> ^[+]
        // Only 0-9 chars -> [0-9]
        // One or more numbers from 0-9 -> "+" between [0-9] and "$"
        // The end of string -> "$"
        const regex = /^[+][0-9]+$/
        const phone = control.value
            
        if(!phone?.match(regex)) {
            return {"phone_bad_format": "Phone number has no valid format."};
        }

        return null;
        
    }
    
}