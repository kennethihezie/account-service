import { Injectable, UnauthorizedException } from "@nestjs/common"
import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"
import { Request } from "express";
import { config } from "src/common/config/config";
import { IJwtLoginPayload } from "src/common/interfaces/login-jwt.interface";
import { RedisService } from "dkp-common";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(private readonly redisService: RedisService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: config.jwt.secret,
            passReqToCallback: true
        })
    }

    async validate(req: Request, payload: IJwtLoginPayload) {
        await this.redisService.set('ab', 'collins')
        
        const existingToken = await this.redisService.get(payload.userId)

        if (!existingToken) throw new UnauthorizedException("Invalid token")

        const authHeader = req.get('Authorization')

        if (!authHeader) throw new UnauthorizedException("Invalid token")

        const token = authHeader.replace('Bearer', '').trim()

        if (existingToken !== token) throw new UnauthorizedException("Invalid token")

        return payload
    }
}