import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from '../auth/auth.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(private readonly auth: AuthService) {}

  @Get('profile')
  profile(@Req() request: Request & { user: { id: string } }) {
    return this.auth.getProfile(request.user.id);
  }
}
