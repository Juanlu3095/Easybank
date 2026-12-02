import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export class UserValidator{

    /**
    * It validates DNI or NIE input in form.
    * @returns Null if is valid. A js object with errors in case input is not valid.
    */
    static validateDni = (): ValidatorFn => {
        return (control: AbstractControl<string>): ValidationErrors | null => {
            const dni = control.value
            if (dni.length != 9){
                return {"dni_bad_format": "DNI/NIE must have 9 characters."};
            }

            const stringDni = "TRWAGMYFPDXBNJZSQVHLCKE";
            const dni_letter = dni.charAt(8)
            const dni_numbers = dni.substring(0,8)

            // Validates a string has only numbers (isNaN accepts chars like "+")
            // https://stackoverflow.com/questions/1779013/check-if-string-contains-only-digits
            const strHasOnlyNumbers = (value: string) => /^\d+$/.test(value)
            if(!strHasOnlyNumbers(dni_numbers)) {
                return {"dni_bad_format": "DNI/NIE has no valid format."};
            }

            const remainder = parseInt(dni_numbers)%23

            if(stringDni.charAt(remainder) !== dni_letter.toUpperCase()){
                return {"dni_bad_format": "DNI/NIE has no valid format."};
            }
        
            // When control.value is valid
            return null;
        }
    }

    // https://stackoverflow.com/questions/4338267/validate-phone-number-with-javascript
    /**
     * Validates phone number. It allows chars like '+'.
     * @returns Null if is valid. A js object with errors in case input is not valid.
     */
    static validatePhone = (): ValidatorFn => {
        return (control: AbstractControl<string>): ValidationErrors | null => {
            const regex = new RegExp("^(\\+34|0034|34)?[6789]\\d{8}$")
            const phone = control.value
            
            if(regex.test(phone)) {
                return {"phone_bad_format": "Phone number has no valid format."};
            }

            return null;
        }
    }

    /**
     * Validates if password and repeat password are equal.
     * @returns Null if is valid. A js object with errors in case input is not valid.
     */
    static validateRepeatPassword = (): ValidatorFn => {
        return (control: AbstractControl<string>): ValidationErrors | null => {
            
            return {"repeat_password": "Both passwords must be equal."};

            return null;
        }
    }

    // https://v20.angular.dev/guide/forms/form-validation#validating-input-in-reactive-forms
    // https://stackoverflow.com/questions/64259647/validate-special-characters-in-angular
    // https://www.geeksforgeeks.org/angular-js/how-to-perform-custom-validation-in-angular-forms/
    /**
    * It validates usercode input in form.
    * @returns Null if is valid. A js object with errors in case input is not valid.
    */
    static validateUsercode = (): ValidatorFn  => {
        return (control: AbstractControl): ValidationErrors | null => {
            const validChars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz0123456789";

            // Usercode must have 10 characters
            if(control.value.length !== 10){
                return {"usercode": "Usercode must have 10 characters."};
            }

            // If any char in control value is not included in validChars, it is not valid value
            for (let i=0; i < control.value.length; i++){
                if(!validChars.includes(control.value.charAt(i))){
                    return {"usercode": "Usercode must have only letters and number and no other characters."}
                };
            }
        
            // When control.value is valid
            return null;
        }
    }
}