interface RegisterBody {
    name: string;
    email: string;
    handle: string;
    password: string;
}

export class RegisterUserDTO {
    private constructor(
        public readonly name: string,
        public readonly handle: string,
        public readonly email: string,
        public readonly password: string,
    ) { }

    public static createObject(
        object: { [key: string]: any } = {}
    ): RegisterUserDTO {
        const { name, handle, email, password } = object as RegisterBody;

        return new RegisterUserDTO(name, handle, email, password);
    }
}
