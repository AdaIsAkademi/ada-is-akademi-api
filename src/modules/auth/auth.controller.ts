import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import { Roles } from './decorators/roles.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: any) {
    return {
      message: 'Token geçerli',
      user,
    };
  }

  @Get('test-role')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'employer')
  testRole(@CurrentUser() user: any) {
    return {
      message: 'Bu endpoint sadece system_admin ve employer rollerine açıktır.',
      user,
    };
  }
}
