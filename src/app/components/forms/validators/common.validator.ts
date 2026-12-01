import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

/**
 * This class allows to validate inputs that are common to many objects.
 */
export class CommonValidator{

    /**
     * Validates if a String has no spaces and other special characters.
     * @returns Null if is valid. A js object with errors in case input is not valid.
     */
    static validateStrictString = (): ValidatorFn => {
        return (control: AbstractControl): ValidationErrors | null => {
            const validChars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz";
            // If any char in control value is not included in validChars, it is not valid value
            for (let i=0; i < control.value.length; i++){
                if(!validChars.includes(control.value.charAt(i))){
                    return {"strict_string_not_valid": "String must have only letters and no other characters."}
                };
            }                        
        
            // When control.value is valid
            return null;
        }
    }
}