import { AbstractControl } from "@angular/forms";


export function nameValidator(name: AbstractControl) {
    const value = name.value
    const regex = new RegExp('[0-9]')
    if (!name) {
        return null;
    }
    if (regex.test(value)) {
        return { noNumber: true }
    }
    return null
}

export function passwordMisMatchValidators(names: AbstractControl) {
    if (!names) {
        return null
    }
    const password = names.get('password')?.value;
    const confirmPassword = names.get('confirmPassword')?.value
    if (password != confirmPassword) {
        return { passwordMismatch: true }
    }
    return null;
}