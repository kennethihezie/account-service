import { ConfigService } from '@nestjs/config';
import * as dotenv from 'dotenv';

dotenv.config();

const configService: ConfigService = new ConfigService();

export const config = {
    app: {
        port: configService.get<number>("PORT") || 3000
    },
    jwt: {
        secret: configService.get<string>('JWT_SECRET'),
    },
    db: {
        url: configService.get<string>('DB_URL') || 'localhost',
        name: configService.get<string>('DB_NAME')
    },
    redis: {
        host: configService.get<string>('REDIS_HOST') || 'redis',
        port: Number(configService.get<string>('REDIS_PORT') || 6379),
    },
    rabbitMQ: {
        uri: configService.get<string>('RMQ_URI') || 'localhost',
    }
}