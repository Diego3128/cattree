import { Request } from 'express';
import { UserResponseDto } from '../../dtos/auth/user-response.dto';

/** This type represents a request that has successfully passed through Auth.checkAuthToken middleware **/
export interface AuthenticatedRequest extends Request {
  user: UserResponseDto; // NOT optional. It's guaranteed to be here.
}