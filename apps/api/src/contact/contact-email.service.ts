import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { ContactDto } from './contact.dto';

@Injectable()
export class ContactEmailService {
  constructor(private readonly config: ConfigService) {}

  async send(dto: ContactDto) {
    const host = this.config.get<string>('SMTP_HOST');
    const user = this.config.get<string>('SMTP_USER');
    const pass = this.config.get<string>('SMTP_PASS');
    const recipient = this.config.get<string>('CONTACT_TO_EMAIL', 'muqadsabaig20@gmail.com');

    if (!host || !user || !pass) {
      throw new ServiceUnavailableException('Email delivery is not configured. Please use WhatsApp or email directly.');
    }

    const port = this.config.get<number>('SMTP_PORT', 465);
    const secure = this.config.get<string>('SMTP_SECURE', 'true') === 'true';
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
    const safeName = this.escape(dto.name);
    const safeEmail = this.escape(dto.email);
    const safeCompany = this.escape(dto.company?.trim() || 'Not provided');
    const safeMessage = this.escape(dto.message).replace(/\n/g, '<br>');
    const subjectName = dto.name.replace(/[\r\n]+/g, ' ').trim();

    try {
      await transporter.sendMail({
        from: this.config.get<string>('CONTACT_FROM_EMAIL') || `Muqadsa Portfolio <${user}>`,
        to: recipient,
        replyTo: dto.email,
        subject: `Portfolio enquiry from ${subjectName}`,
        text: `Name: ${dto.name}\nEmail: ${dto.email}\nCompany: ${dto.company || 'Not provided'}\n\n${dto.message}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#161a18">
            <h2 style="color:#c76532">New portfolio enquiry</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Company:</strong> ${safeCompany}</p>
            <hr style="border:0;border-top:1px solid #ddd;margin:24px 0">
            <p style="line-height:1.7">${safeMessage}</p>
          </div>
        `,
      });
    } catch {
      throw new ServiceUnavailableException('The email could not be delivered. Please use WhatsApp or email directly.');
    }
  }

  private escape(value: string) {
    return value.replace(/[&<>'"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
    })[character] ?? character);
  }
}
