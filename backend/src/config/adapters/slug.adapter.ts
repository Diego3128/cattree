import slug from "slug";

export class Slug {
    static slug(text: string) {
        return slug(text, "-");
    }
}