import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './user.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
        private configService: ConfigService
    ) { }

    async register(authDto: any) {
        const userExists = await this.usersService.findByEmail(authDto.email);
        if (userExists) throw new BadRequestException('User already exists');

        // Ideally: const hashedPassword = await bcrypt.hash(authDto.password, 10);
        return this.usersService.create(authDto);
    }

    async login(authDto: any) {
        const user = await this.usersService.findByEmail(authDto.email);
        if (!user || user.password !== authDto.password) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const payload = { email: user.email, sub: user._id };
        return {
            access_token: this.jwtService.sign(payload, {
                secret: this.configService.get<string>('JWT_SECRET'),
                expiresIn: '1h'
            })
        };
    }
}