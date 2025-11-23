import { Controller, Get, UseGuards } from '@nestjs/common';
import { AccountService } from '../services/account.service';
import { JwtGaurd } from '../guards/jwt.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { GetCurrentUser } from '../decorators/current-user.decorator';
import type { IJwtLoginPayload } from 'src/common/interfaces/login-jwt.interface';
import { MessagePattern } from '@nestjs/microservices';
import { CREATE_ACCOUNT_EVENT } from 'dkp-common';

@ApiTags('Account')
@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) { }

  @ApiBearerAuth('jwt')
  @UseGuards(JwtGaurd)
  @Get()
  async getAccountById(@GetCurrentUser() user: IJwtLoginPayload) {
    return this.accountService.getAccountId(user.accountId)
  }

  @MessagePattern(CREATE_ACCOUNT_EVENT)
  async createAccount({ userId }: { userId: string }) {
    return this.accountService.createAccount(userId)
  }
}
