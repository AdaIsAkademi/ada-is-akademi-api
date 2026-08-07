import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

export interface SupabaseJwtPayload {
  sub: string;
  email?: string;
  role?: string;
  app_metadata?: {
    role?: string;
    [key: string]: any;
  };
  user_metadata?: any;
}

@Injectable()
export class SupabaseStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('SUPABASE_JWT_SECRET', { infer: true })!,
    });
  }

  async validate(payload: SupabaseJwtPayload) {
    if (!payload || !payload.sub) {
      throw new UnauthorizedException('Geçersiz token payload');
    }

    // Supabase genelde rolü app_metadata.role veya direkt role alanında tutar
    const userRole = payload.app_metadata?.role || payload.role || 'worker';

    return {
      id: payload.sub,
      email: payload.email,
      role: userRole,
      metadata: payload.user_metadata,
    };
  }
}
