export class UUID {
    static generateUUID = ()=> {
        return crypto.randomUUID();
    }
}