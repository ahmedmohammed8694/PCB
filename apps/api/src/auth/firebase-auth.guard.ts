import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { FirebaseService } from './firebase.service';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(private readonly firebaseService: FirebaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid Authorization header');
    }

    const token = authHeader.split('Bearer ')[1];
    const decodedToken = await this.firebaseService.verifyIdToken(token);

    if (!decodedToken) {
      throw new UnauthorizedException('Invalid or expired Firebase ID token');
    }

    // Attach decoded user info to request object
    request.user = {
      uid: decodedToken.uid,
      phoneNumber: decodedToken.phone_number || '+919999999999',
    };

    return true;
  }
}
