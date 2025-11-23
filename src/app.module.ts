import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { config } from './common/config/config';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AccountModule } from './account/account.module';
import { RedisCacheModule } from 'dkp-common';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    JwtModule.register({ global: true }),
    MongooseModule.forRoot(config.db.url, { dbName: config.db.name }),
    RedisCacheModule.register({
      host: config.redis.host,
      port: config.redis.port
    }),
    AccountModule
  ]
})
export class AppModule { }
