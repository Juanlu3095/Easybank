export class LoginData{
    private usercode: string;
    private password: string;

    constructor(
        usercode: string,
        password: string
    ){
        this.usercode = usercode;
        this.password = password;
    }

    public getUsercode() {
        return this.usercode;
    }

    public getPassword() {
        return this.password;
    }
}