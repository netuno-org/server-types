import {org} from '../types';
import File from '../objects/File';
import SMTPConfig from '../objects/SMTPConfig';
import Values from '../objects/Values';
import _storage from './storage';
import _imap from './imap';

/**
 * SMTP
 * 
 * Resource of sending e-mail by SMTP.
*/
interface SMTP {
	attachment: {
		/**
		 * Add attachment file to e-mail.
		 *
		 * @param name - The name of the attachment.
		 * @param type - The content type of the attachment, for example image/png, text/html, application/zip, and many others...
		 * @param file - The file.
		 * @returns Current SMTP object.
		 */
		(name: string, type: string, file: File): SMTP;
		/**
		 * Add attachment file to e-mail.
		 *
		 * @param name - The name of the attachment.
		 * @param type - The content type of the attachment, for example image/png, text/html, application/zip, and many others...
		 * @param file - The file.
		 * @param contentId - The attachment ID to be used in HTML content as `<img src="cid:attachment"/>`.
		 * @returns Current SMTP object.
		 */
		(name: string, type: string, file: File, contentId: string): SMTP;
		/**
		 * Add attachment file to e-mail.
		 *
		 * @param name - The name of the attachment.
		 * @param type - The content type of the attachment, for example image/png, text/html, application/zip, and many others...
		 * @param file - The file.
		 * @param contentId - The attachment ID to be used in HTML content as `<img src="cid:attachment"/>`.
		 * @param inline - Whether or not to be injected into the content.
		 * @returns Current SMTP object.
		 */
		(name: string, type: string, file: File, contentId: string, inline: boolean): SMTP;
		/**
		 * Add attachment file to e-mail.
		 *
		 * @param name - The name of the attachment.
		 * @param type - The content type of the attachment, for example image/png, text/html, application/zip, and many others...
		 * @param file - The file.
		 * @returns Current SMTP object.
		 */
		(name: string, type: string, file: typeof _storage): SMTP;
		/**
		 * Add attachment file to e-mail.
		 *
		 * @param name - The name of the attachment.
		 * @param type - The content type of the attachment, for example image/png, text/html, application/zip, and many others...
		 * @param file - The file.
		 * @param contentId - The attachment ID to be used in HTML content as `<img src="cid:attachment"/>`.
		 * @returns Current SMTP object.
		 */
		(name: string, type: string, file: typeof _storage, contentId: string): SMTP;
		/**
		 * Add attachment file to e-mail.
		 *
		 * @param name - The name of the attachment.
		 * @param type - The content type of the attachment, for example image/png, text/html, application/zip, and many others...
		 * @param file - The file.
		 * @param contentId - The attachment ID to be used in HTML content as `<img src="cid:attachment"/>`.
		 * @param inline - Whether or not to be injected into the content.
		 * @returns Current SMTP object.
		 */
		(name: string, type: string, file: typeof _storage, contentId: string, inline: boolean): SMTP;
	}
	bcc: {
		/**
		 * Gets whoever receives a hidden copy of the e-mail.
		 *
		 * @returns The e-mail of who will receive the e-mail as a blind copy.
		 */
		(): string;
		/**
		 * Defines who receives a hidden copy of the e-mail.
		 *
		 * @param bcc - The e-mail of who will receive the e-mail as a blind copy.
		 * @returns Current SMTP object.
		 */
		(bcc: string): SMTP;
	}
	cc: {
		/**
		 * Gets whoever receives a copy of the e-mail.
		 *
		 * @returns The e-mail of who will receive the e-mail as a copy.
		 */
		(): string;
		/**
		 * Defines who receives a copy of the e-mail.
		 *
		 * @param cc - The e-mail of who will receive the e-mail as a copy.
		 * @returns Current SMTP object.
		 */
		(cc: string): SMTP;
	}
	config: {
		/**
		 * Starts a new configuration of its own.
		 *
		 * @returns Configuration object loaded from received data.
		 */
		(): SMTPConfig;
		/**
		 * Starts a new configuration of its own.
		 *
		 * @param config - Configuration definition data structure.
		 * @returns Configuration object loaded from received data.
		 */
		(config: Values): SMTPConfig;
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current SMTP object.
		 */
		(config: SMTPConfig): SMTP;
	}
	emptyMail: {
		(): org.netuno.psamata.mail.Mail;
	}
	enabled: {
		/**
		 * Checks if it is enabled.
		 *
		 * @returns Result whether or not it is activated.
		 */
		(): boolean;
		/**
		 * Sets whether it is enabled.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current SMTP object.
		 */
		(enabled: boolean): SMTP;
	}
	from: {
		/**
		 * Gets the sender's e-mail address.
		 *
		 * @returns The e-mail address of the sender.
		 */
		(): string;
		/**
		 * Sets the sender's e-mail address.
		 *
		 * @param from - The e-mail address of the sender.
		 * @returns Current SMTP object.
		 */
		(from: string): SMTP;
	}
	getBcc: {
		/**
		 * Gets whoever receives a hidden copy of the e-mail.
		 *
		 * @returns The e-mail of who will receive the e-mail as a blind copy.
		 */
		(): string;
	}
	getCc: {
		/**
		 * Gets whoever receives a copy of the e-mail.
		 *
		 * @returns The e-mail of who will receive the e-mail as a copy.
		 */
		(): string;
	}
	getConfig: {
		/**
		 * Gets the configuration that is being used.
		 *
		 * @returns Object of the active configuration.
		 */
		(): SMTPConfig;
	}
	getFrom: {
		/**
		 * Gets the sender's e-mail address.
		 *
		 * @returns The e-mail address of the sender.
		 */
		(): string;
	}
	getHTML: {
		/**
		 * Gets the HTML of the e-mail body.
		 *
		 * @returns The HTML that will go in the e-mail.
		 */
		(): string;
	}
	getKey: {
		/**
		 * Obtain the SMTP configuration key that is being used.
		 *
		 * @returns Name of the SMTP configuration key being used.
		 */
		(): string;
	}
	getMultipartSubtype: {
		/**
		 * Gets the multipart subtype such as `mixed`,` alternative`, `digest` and` parallel`.
		 *
		 * @returns The multipart subtype.
		 */
		(): string;
	}
	getReplyTo: {
		/**
		 * Gets who should receive the email reply.
		 *
		 * @returns The e-mail of who will receive the e-mail as a reply.
		 */
		(): string;
	}
	getSubject: {
		/**
		 * Gets the title of the email.
		 *
		 * @returns The title that will go in the e-mail.
		 */
		(): string;
	}
	getSubjectPrefix: {
		/**
		 * Gets the prefix of the e-mail title.
		 *
		 * @returns The prefix of the title that will go in the e-mail.
		 */
		(): string;
	}
	getText: {
		/**
		 * Gets the body text of the e-mail.
		 *
		 * @returns The text that will go in the e-mail.
		 */
		(): string;
	}
	getTo: {
		/**
		 * Gets the recipient's e-mail address.
		 *
		 * @returns The recipient's e-mail address.
		 */
		(): string;
	}
	html: {
		/**
		 * Gets the HTML of the e-mail body.
		 *
		 * @returns The HTML that will go in the e-mail.
		 */
		(): string;
		/**
		 * Defines the HTML of the e-mail body.
		 *
		 * @param html - The HTML that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(html: string): SMTP;
	}
	init: {
		/**
		 * Starts a new instance of SMTP using the STMP configuration of the `default` key.
		 *
		 * @returns The new instance of the SMTP resource based on the `default` STMP configuration.
		 */
		(): SMTP;
		/**
		 * Starts a new instance of SMTP from a specific configuration.
		 *
		 * @param configKey - Key of the SMTP configuration that will be used.
		 * @returns The new instance of the SMTP resource based on the specified SMTP configuration.
		 */
		(configKey: string): SMTP;
		/**
		 * Starts a new instance of SMTP from a configuration that is defined in its own configuration object.
		 *
		 * @param config - Configuration that will be used.
		 * @returns The new instance of the SMTP resource based on the defined configuration.
		 */
		(config: SMTPConfig): SMTP;
	}
	isEnabled: {
		/**
		 * Checks if it is enabled.
		 *
		 * @returns Result whether or not it is activated.
		 */
		(): boolean;
	}
	key: {
		/**
		 * Obtain the SMTP configuration key that is being used.
		 *
		 * @returns Name of the SMTP configuration key being used.
		 */
		(): string;
	}
	mail: {
		(): org.netuno.psamata.mail.Mail;
	}
	multipartSubtype: {
		/**
		 * Gets the multipart subtype such as `mixed`,` alternative`, `digest` and` parallel`.
		 *
		 * @returns The multipart subtype.
		 */
		(): string;
		/**
		 * Defines the multipart subtype such as `mixed`,` alternative`, `digest` and` parallel`.
		 *
		 * @param multipartSubtype - The multipart subtype.
		 * @returns Current SMTP object.
		 */
		(multipartSubtype: string): SMTP;
	}
	replyTo: {
		/**
		 * Gets who should receive the email reply.
		 *
		 * @returns The e-mail of who will receive the e-mail as a reply.
		 */
		(): string;
		/**
		 * Defines who should be replied to the email.
		 *
		 * @param replyTo - The e-mail of who will receive the e-mail as a reply.
		 * @returns Current SMTP object.
		 */
		(replyTo: string): SMTP;
	}
	send: {
		/**
		 * Performs the sending of the e-mail.
		 *
		 */
		(): void;
		(mail: org.netuno.psamata.mail.Mail): void;
	}
	setBcc: {
		/**
		 * Defines who receives a hidden copy of the e-mail.
		 *
		 * @param bcc - The e-mail of who will receive the e-mail as a blind copy.
		 * @returns Current SMTP object.
		 */
		(bcc: string): SMTP;
	}
	setCc: {
		/**
		 * Defines who receives a copy of the e-mail.
		 *
		 * @param cc - The e-mail of who will receive the e-mail as a copy.
		 * @returns Current SMTP object.
		 */
		(cc: string): SMTP;
	}
	setConfig: {
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current SMTP object.
		 */
		(config: SMTPConfig): SMTP;
	}
	setEnabled: {
		/**
		 * Sets whether it is enabled.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current SMTP object.
		 */
		(enabled: boolean): SMTP;
	}
	setFrom: {
		/**
		 * Sets the sender's e-mail address.
		 *
		 * @param from - The e-mail address of the sender.
		 * @returns Current SMTP object.
		 */
		(from: string): SMTP;
	}
	setHTML: {
		/**
		 * Defines the HTML of the e-mail body.
		 *
		 * @param html - The HTML that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(html: string): SMTP;
	}
	setMultipartSubtype: {
		/**
		 * Defines the multipart subtype such as `mixed`,` alternative`, `digest` and` parallel`.
		 *
		 * @param multipartSubtype - The multipart subtype.
		 * @returns Current SMTP object.
		 */
		(multipartSubtype: string): SMTP;
	}
	setReplyTo: {
		/**
		 * Defines who should be replied to the email.
		 *
		 * @param replyTo - The e-mail of who will receive the e-mail as a reply.
		 * @returns Current SMTP object.
		 */
		(replyTo: string): SMTP;
	}
	setSubject: {
		/**
		 * Sets the title of the e-mail.
		 *
		 * @param subject - The title that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(subject: string): SMTP;
	}
	setSubjectPrefix: {
		/**
		 * Defines the prefix of the e-mail title.
		 *
		 * @param subjectPrefix - The prefix of the title that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(subjectPrefix: string): SMTP;
	}
	setText: {
		/**
		 * Defines the body text of the e-mail.
		 *
		 * @param text - The text that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(text: string): SMTP;
	}
	setTo: {
		/**
		 * Sets the recipient's e-mail address.
		 *
		 * @param to - The recipient's e-mail address.
		 * @returns Current SMTP object.
		 */
		(to: string): SMTP;
	}
	subject: {
		/**
		 * Gets the title of the email.
		 *
		 * @returns The title that will go in the e-mail.
		 */
		(): string;
		/**
		 * Sets the title of the e-mail.
		 *
		 * @param subject - The title that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(subject: string): SMTP;
	}
	subjectPrefix: {
		/**
		 * Gets the prefix of the e-mail title.
		 *
		 * @returns The prefix of the title that will go in the e-mail.
		 */
		(): string;
		/**
		 * Defines the prefix of the e-mail title.
		 *
		 * @param subjectPrefix - The prefix of the title that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(subjectPrefix: string): SMTP;
	}
	text: {
		/**
		 * Gets the body text of the e-mail.
		 *
		 * @returns The text that will go in the e-mail.
		 */
		(): string;
		/**
		 * Defines the body text of the e-mail.
		 *
		 * @param text - The text that will go in the e-mail.
		 * @returns Current SMTP object.
		 */
		(text: string): SMTP;
	}
	to: {
		/**
		 * Gets the recipient's e-mail address.
		 *
		 * @returns The recipient's e-mail address.
		 */
		(): string;
		/**
		 * Sets the recipient's e-mail address.
		 *
		 * @param to - The recipient's e-mail address.
		 * @returns Current SMTP object.
		 */
		(to: string): SMTP;
	}
	with: {
		(imap: typeof _imap): SMTP;
	}
}
declare const _smtp: SMTP;
export default _smtp;