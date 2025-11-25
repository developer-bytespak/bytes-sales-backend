// src/gmail/interfaces/mail-options.interface.ts
export interface MailOptions {
    to: string;        // Jisko email bhejna hai (recipient)
    from: string;      // Kaun email bhej raha hai (sender)
    subject: string;   // Email ka subject
    text?: string;     // Email body (plain text, optional)
    html?: string;     // Email body (HTML format, optional)
  }