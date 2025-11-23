import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Account, AccountDocument } from '../schema/account.schema';
import { Model } from 'mongoose';
import { AUTH_SERVICE, UPDATE_ACCOUNT_ID_EVENT } from 'dkp-common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AccountService {
  constructor(
    @InjectModel(Account.name) private readonly accountModel: Model<AccountDocument>,
    @Inject(AUTH_SERVICE) private readonly client: ClientProxy
) { }

  async createAccount(userId: string) {
    const account = await this.accountModel.create({ userId, accountNumber: Date.now().toString() })

    account.save()

    this.client.emit(UPDATE_ACCOUNT_ID_EVENT, { userId: account.userId, accountId: account._id.toString() })

    return account
  }

  async getAccountId(id: string) {
    const account = await this.accountModel.findOne({ _id: id }).lean()

    if (!account) throw new NotFoundException("Account not found")

    return account
  }
}
