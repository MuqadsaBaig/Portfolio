import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ContactDto } from './contact.dto';
import { ContactMessageEntity } from './contact.entity';
import { CONTACT_REPOSITORY } from '../database/database.tokens';

@Injectable()
export class ContactService {
  constructor(@Inject(CONTACT_REPOSITORY) private readonly messages: Repository<ContactMessageEntity>) {}
  create(dto: ContactDto) { return this.messages.save(this.messages.create(dto)); }
  list() { return this.messages.find({ order: { createdAt: 'DESC' } }); }
  async review(id: string) {
    const message = await this.messages.preload({ id, reviewed: true });
    if (!message) throw new NotFoundException('Message not found.');
    return this.messages.save(message);
  }
}
