import { Module } from "@nestjs/common";
import { AuthService } from "src/services/auth.service";
import { AuthController } from "src/controllers/auth.controller";
import { JwtModule, JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { User, UserSchema } from "src/models/user.schema";
import { UsersService } from "src/services/user.service";
import { JwtStrategy } from "src/services/jwt.strategy";


@Module({
    imports: [
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                secret: config.get<string>('JWT_SECRET'),
            }),
        })
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtService, UsersService, JwtStrategy],
})
export class AuthModule { }