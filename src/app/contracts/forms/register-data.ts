export class RegisterData{
    private name: string;
    private surname: string;
    private email: string;
    private phone: string;
    private dni: string;
    private password: string;
    private repeat_password: string;

    constructor(
        name: string,
        surname: string,
        email: string,
        phone: string,
        dni: string,
        password: string,
        repeat_password: string
    ){
        this.name = name;
        this.surname = surname;
        this.email = email;
        this.phone = phone;
        this.dni = dni;
        this.password = password;
        this.repeat_password = repeat_password;
    }

    public getName(){
        return this.name;
    }

    public getSurname(){
        return this.surname;
    }

    public getEmail(){
        return this.email;
    }

    public getPhone(){
        return this.phone;
    }

    public getDni(){
        return this.dni;
    }

    public getPassword(){
        return this.password;
    }

    public getRepeatPassword(){
        return this.repeat_password;
    }
}