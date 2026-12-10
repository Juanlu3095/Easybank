# Angular Form validators guide

This guide will explain how to use this validators in both reactive and template drive forms according to Angular docs and other
guides from internet.

## Introduction

Angular provide two types of forms: template driven forms and reactive forms.
The first one allows to use Angular directives in HTML templates directly.
In the other one, in reactive forms you need to use FormBuilder, FormGroup and FormControl classes to create your form in the .ts file,
and then you can add it to your HTML template.
Both cases allows to use Angular Validators and Custom Validators, but they always must comply with the contract (types/interfaces).

## Template driven form validators

In template driven forms, you add validators directly in your template:

```html
<input type="text" [(ngModel)]="name" #nameInput="ngModel" name="name" placeholder="Enter your name" strictString required>
```

Here you can see two validators: "strictString" and "required". The second is the one used in HTML no matter the framework or library used.
The first one is a custom validator. We created it in this same folder in <ins>strictString.validator.ts</ins> file.
To create a custom validator we need to create a class which must implement the interface (cannot use a class method) <ins>Validator</ins>
and also mark it with @Directive:

```typescript
@Directive({
  selector: '[strictString]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => StrictStringValidator),
      multi: true
    },
  ],
})
export class StrictStringValidator implements Validator{
    validate(control: AbstractControl<string>): ValidationErrors | null {
        ...
    }
}
```

In @Directive:

- "selector" provides an identificator for adding to HTML template. Angular will try to validate any html element with this id.
- "providers" register this directive in Angular's dependency injector system.
- "provide" to register as validator. NG_VALIDATORS tells Angular this is a form validator.
- "useExisting" tells Angular which implementation must be use for this provider. In this case it must create an instance of 
  StrictStringValidator class.
- "multi" allows to use more than one validator instead of replacing another provider.

Since this class implements Validator interface, it must implement the validate method, which will return null in case the validation
has no error. In case there is an error, it must return an object with the error:

{ "string-strict": "String format is not correct" }

The key value can be used in HTML template to show data according to errors:

```html
@if(nameInput.dirty || nameInput.touched) {
    @if(nameInput.hasError('string-strict')) {
        <div class="input-error">
            {{ nameInput.getError("string-strict") }}
        </div>
    }
}
```

Dirty and touched are used to only show errors when user tried to write in form.

To check if the form is valid we can use ngForm:

```html
<form (ngSubmit)="sendContactForm(contactFormHtml)" #contactFormHtml="ngForm">
```

```typescript
sendContactForm(contactFormHtml: NgForm){
    if(contactFormHtml.valid){
      ...
    }
  }
```

Remember that in this version of Angular, since it does not use zone.js and has provideZonelessChangeDetection() in app.config.ts,
we need to use signals to show success or failure messages in template. If not, it will not synchronize with html:

```typescript
formSubmitted = signal(false);
submitError = signal(false)

constructor(private messageService: MessageService){
    this.formSubmitted.set(false)
    this.submitError.set(false)
}

sendContactForm(contactFormHtml: NgForm){
    if(contactFormHtml.valid){
        ...
        this.messageService.sendMessage(formData).subscribe({
            next: (response) => {
              this.formSubmitted.set(true);
            },
            error: (error) => {
              this.submitError.set(true);
            }
        })
    }
}
```

```html
<button type="submit" class="btn-submit">
    Submit
</button>
@if(formSubmitted()){
    <div class="formSubmittedSuccess">
        <p>Form submitted successfully!</p>
    </div>
}
@if(submitError()){
    <div class="formSubmittedError">
        <p>An error has ocurred when submitting your message.</p>
    </div>
}
```

## Reactive form validators

In this type of forms, you must create a FormBuilder or FormGroup object and add validators there:

```typescript
loginForm = new FormGroup({
    usercode: new FormControl("", UserValidator.validateUsercode()),
    password: new FormControl("", Validators.compose([Validators.required, Validators.minLength(8)]))
})
```

As you can see, in this case we can use methods directly for validators with no directive at all. The only requirement
is this method must return ValidatorsErrors or null (in case all is OK).
Mainly, we have wrote static methods for reactive form validators, but directives the same way as in template driven forms
can be used.

Now in HTML template we only add loginForm to <form> element:

```html
<form [formGroup]="loginForm" (ngSubmit)="submitLogin()">
    ...
</form>
```

Add formControlName to inputs to allow validation in each one:

```html
<input type="text" placeholder="Usercode" formControlName="usercode">
@if((loginForm.dirty || loginForm.touched) && loginForm.controls.usercode.hasError('usercode')){
    <div class="input-error">
        {{ loginForm.controls.usercode.getError('usercode') }}
    </div>
}
```

Finally the submit method:

```typescript
submitLogin(){
    if(this.loginForm.valid) {
      ...
    }
}
```

For more information visit Angular guide: https://v20.angular.dev/guide/forms/