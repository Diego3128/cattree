export interface UserResponse {
  id: string;
  name: string;
  handle: string;
  email: string;
  description: string;
  image: string;
  links: string;
}

export class UserResponseDto {
  static fromModel(user: any): UserResponse {
    return {
      id: user._id.toString(), // Convert ObjectId to string, drops the underscore
      name: user.name,
      handle: user.handle,
      email: user.email,
      description: user.description ?? "",
      image: user.image ?? "",
      links: user.links ?? "[]",
    };
  }
}