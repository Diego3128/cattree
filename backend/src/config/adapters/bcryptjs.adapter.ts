import { genSalt, hash, compare, genSaltSync, hashSync } from "bcryptjs";

export class BcryptAdapter {
    static hashPassword = async (password: string): Promise<string> => {
        const salt = await genSalt(10);
        const passwordHash = await hash(`${password}`, salt);
        return passwordHash;
    }
    static checkPassword = async (password: string, hash: string): Promise<boolean> => {
        return await compare(password, hash);
    }
    static hashPasswordSync = (password: string): string => {
        const salt = genSaltSync(10);
        const passwordHash = hashSync(password, salt);
        return passwordHash;
    }
};