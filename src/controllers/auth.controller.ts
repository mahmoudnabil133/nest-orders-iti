import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { JwtAuthGuard } from '../services/jwt-auth.guard';
import { UsersService } from '../services/user.service';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly usersService: UsersService,
    ) { }

    @Post('register')
    async register(@Body() authDto: any) {
        return this.authService.register(authDto);
    }

    @Post('login')
    async login(@Body() authDto: any) {
        return this.authService.login(authDto);
    }

    @UseGuards(JwtAuthGuard)
    @Post('profile')
    getProfile(@Request() req) {
        return this.usersService.findByEmail(req.user.email);
    }
}