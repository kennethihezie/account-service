import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AccountDocument = Account & Document;

@Schema({
    timestamps: true,
    versionKey: false,
})
export class Account {
    @Prop({ required: true, unique: true })
    accountNumber: string;

    @Prop({ unique: true, required: true })
    userId: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);