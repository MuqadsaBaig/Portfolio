import { Module } from '@nestjs/common';
import { ContactController } from './contact.controller';
import { ContactEmailService } from './contact-email.service';
import { ContactService } from './contact.service';

@Module({
  controllers: [ContactController],
  providers: [ContactService, ContactEmailService],
})
export class ContactModule {}
