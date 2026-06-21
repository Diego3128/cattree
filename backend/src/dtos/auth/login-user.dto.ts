interface LoginBody {
    email: string;
    password: string;
}

export class LoginUserDTO {
    private constructor(
        public readonly email: string,
        public readonly password: string,
    ) { }

    public static createObject(
        object: { [key: string]: any } = {}
    ): LoginUserDTO {
        const { email, password } = object as LoginBody;
        return new LoginUserDTO(email, password);
    }
}
