import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Account, AccountSchema } from './schema/account.schema';
import { AccountController } from './controllers/account.controller';
import { AccountService } from './services/account.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AUTH_QUEUE, AUTH_SERVICE } from 'dkp-common';
import { config } from 'src/common/config/config';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Account.name, schema: AccountSchema }
    ]),
    ClientsModule.register([
      {
        name: AUTH_SERVICE,
        transport: Transport.RMQ,
        options: {
          urls: [config.rabbitMQ.uri],
          queue: AUTH_QUEUE
        }
      }
    ])
  ],
  controllers: [AccountController],
  providers: [AccountService, JwtStrategy],
})
export class AccountModule { }
