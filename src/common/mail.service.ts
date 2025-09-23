import { Injectable } from '@nestjs/common';
import sgMail from '@sendgrid/mail';

@Injectable()
export class MailService {
  constructor() {
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      throw new Error('SENDGRID_API_KEY not set');
    }
    sgMail.setApiKey(apiKey);
  }

  async sendMail(to: string, mail_data: { user_name: string; email: string; password: string }) {
    try {
      const { user_name, email, password } = mail_data;

      const msg = {
        to,
        from: process.env.EMAIL_FROM || "", // must be verified
        templateId: process.env.REGISTRATION_TEMPLATE_ID || "",
        dynamicTemplateData: {
          user_name,
          email,
          password,
        },
      };

      const result = await sgMail.send(msg);
      console.log('Email sent successfully', result);
      return result;
    } catch (err) {
      console.error('Error while sending email for registration >>>', err);
      throw err;
    }
  }
}
