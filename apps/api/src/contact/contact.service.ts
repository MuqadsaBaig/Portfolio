import { Inject, Injectable, Logger, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { ContactDto } from "./contact.dto";
import { ContactMessageEntity } from "./contact.entity";
import { CONTACT_REPOSITORY } from "../database/database.tokens";
import { ContactEmailService } from "./contact-email.service";

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    @Inject(CONTACT_REPOSITORY)
    private readonly messages: Repository<ContactMessageEntity>,
    private readonly email: ContactEmailService,
  ) {}
  async create(dto: ContactDto) {
    const message = await this.messages.save(this.messages.create(dto));
    try {
      await this.email.send(dto);
    } catch (error) {
      this.logger.warn(
        `Contact message ${message.id} was saved, but its notification email failed.`,
      );
    }
    return message;
  }
  list() {
    return this.messages.find({ order: { createdAt: "DESC" } });
  }
  async review(id: string) {
    const message = await this.messages.preload({ id, reviewed: true });
    if (!message) throw new NotFoundException("Message not found.");
    return this.messages.save(message);
  }
}
