export interface User {
    id: string;
    name: string;
    email: string;
    handle: string;
    description: string;
    image: string;
};

export type RegisterForm =  Pick<User,'name' | 'email' | 'handle'> & {
    password: string;
    passwordConfirmation: string;
};

export type LoginForm =  Pick<User,'email'> & {
    password: string;
};


export type UserProfileForm =  Pick<User,'handle' | 'description' >;