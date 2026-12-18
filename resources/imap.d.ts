import {org} from '../types';
import IMAPConfig from '../objects/IMAPConfig';
import Values from '../objects/Values';
import _smtp from './smtp';

/**
 * IMAP
 * 
 * Mailbox query capability through IMAP.
*/
interface IMAP {
	close: {
		/**
		 * Closes and terminates the connection to the current IMAP folder.
		 *
		 */
		(): void;
	}
	config: {
		/**
		 * Starts a new configuration of its own.
		 *
		 * @returns Configuration object loaded from received data.
		 */
		(): IMAPConfig;
		/**
		 * Starts a new configuration of its own.
		 *
		 * @param config - Configuration definition data structure.
		 * @returns Configuration object loaded from received data.
		 */
		(config: Values): IMAPConfig;
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current IMAP object.
		 */
		(config: IMAPConfig): IMAP;
	}
	connect: {
		/**
		 * Makes the connection to the IMAP server.
		 *
		 * @returns IMAPClient object.
		 */
		(): IMAP;
	}
	deletedSize: {
		/**
		 * Deletes messages from an IMAP folder and returns the size (in bytes) of deleted messages.
		 *
		 * @returns Size (in bytes) of deleted messages.
		 */
		(): int;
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
		 * @returns Current IMAP object.
		 */
		(enabled: boolean): IMAP;
	}
	getClient: {
		/**
		 * Returns the IMAPClient object where the resource settings are located.
		 *
		 * @returns IMAPClient object.
		 */
		(): org.netuno.psamata.mail.IMAPClient;
	}
	getConfig: {
		/**
		 * Gets the configuration that is being used.
		 *
		 * @returns Object of the active configuration.
		 */
		(): IMAPConfig;
	}
	init: {
		/**
		 * Starts a new instance of IMAP using the IMAP configuration of the `default` key.
		 *
		 * @returns The new instance of the IMAP resource based on the `default` IMAP configuration.
		 */
		(): IMAP;
		/**
		 * Starts a new instance of IMAP from a specific configuration.
		 *
		 * @param configKey - Key of the IMAP configuration that will be used.
		 * @returns The new instance of the IMAP resource based on the specified IMAP configuration.
		 */
		(configKey: string): IMAP;
		/**
		 * Starts a new instance of IMAP from a configuration that is defined in its own configuration object.
		 *
		 * @param config - Configuration that will be used.
		 * @returns The new instance of the IMAP resource based on the defined configuration.
		 */
		(config: IMAPConfig): IMAP;
	}
	isEnabled: {
		/**
		 * Checks if it is enabled.
		 *
		 * @returns Result whether or not it is activated.
		 */
		(): boolean;
	}
	mail: {
		/**
		 * Returns a specific message in the IMAP folder.
		 *
		 * @param position - Message index
		 * @returns Message.
		 */
		(position: int): org.netuno.psamata.mail.Mail;
	}
	mails: {
		/**
		 * Returns all messages contained in the folder.
		 *
		 * @returns Message list.
		 */
		(): org.netuno.psamata.mail.Mail[];
		/**
		 * Returns a specific range of messages contained in the IMAP folder.
		 *
		 * @param start - First message index
		 * @param start - Index of last message.
		 * @returns Message list.
		 */
		(start: int, start: int): org.netuno.psamata.mail.Mail[];
	}
	newSize: {
		/**
		 * Returns the size (in bytes) of new (unread) messages in an IMAP folder.
		 *
		 * @returns Size (in bytes) of messages new unread messages.
		 */
		(): int;
	}
	openFolder: {
		/**
		 * Opens the server's INBOX folder (reading mode).
		 *
		 * @param name - INBOX folder name.
		 * @returns Current IMAP feature.
		 */
		(name: string): IMAP;
		/**
		 * Opens the server's INBOX folder, however, specifying whether it is in writing mode or not.
		 *
		 * @param name - INBOX folder name.
		 * @param write - Whether or not it is in writing mode.
		 * @returns Current IMAP feature.
		 */
		(name: string, write: boolean): IMAP;
	}
	setConfig: {
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current IMAP object.
		 */
		(config: IMAPConfig): IMAP;
	}
	setEnabled: {
		/**
		 * Sets whether it is enabled.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current IMAP object.
		 */
		(enabled: boolean): IMAP;
	}
	size: {
		/**
		 * Returns the size (in bytes) of messages in an IMAP folder.
		 *
		 * @returns The size (in bytes) of messages.
		 */
		(): int;
	}
	unreadSize: {
		/**
		 * Returns the size (in bytes) of all unread messages in an IMAP folder.
		 *
		 * @returns Size (in bytes) of unread messages.
		 */
		(): int;
	}
	with: {
		/**
		 * Defines a new SMTP configuration different from the current one.
		 *
		 * @param smtp - SMTP configuration to be used.
		 * @returns Current IMAP feature.
		 */
		(smtp: typeof _smtp): IMAP;
	}
}
declare const _imap: IMAP;
export default _imap;