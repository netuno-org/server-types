import {} from '../types';

/**
 * SMTPConfig
 * 
 * Definição da configuração do SMTP.
*/
interface SMTPConfig {
	getAuthMechanisms: {
		/**
		 * Returns which authentication mechanisms are being used in the current configuration.
		 *
		 * @returns Authentication mechanisms used in the current configuration.
		 */
		(): string;
	}
	getAuthNTLMDomain: {
		/**
		 * Returns the NTLM domain used in the current configuration.
		 *
		 * @returns The NTLM domain.
		 */
		(): string;
	}
	getBcc: {
		/**
		 * Returns email addresses in the BCC (Blind Carbon Copy) field.
		 *
		 * @returns The email addresses.
		 */
		(): string;
	}
	getCc: {
		/**
		 * Returns email addresses in the CC (Carbon Copy) field
		 *
		 * @returns The email addresses.
		 */
		(): string;
	}
	getFrom: {
		/**
		 * Returns the sender email address of the current configuration.
		 *
		 * @returns Email address.
		 */
		(): string;
	}
	getHTML: {
		/**
		 * Returns the HTML code of the email message.
		 *
		 * @returns The HTML code.
		 */
		(): string;
	}
	getHost: {
		/**
		 * Returns the current configuration host.
		 *
		 * @returns Host of the current configuration.
		 */
		(): string;
	}
	getMultipartSubtype: {
		/**
		 * Returns the subtype of the multipart email message.
		 *
		 * @returns Message subtype.
		 */
		(): string;
	}
	getPassword: {
		/**
		 * Returns the current configuration password.
		 *
		 * @returns Password.
		 */
		(): string;
	}
	getPort: {
		/**
		 * Returns the current configuration port.
		 *
		 * @returns Port of the current configuration.
		 */
		(): int;
	}
	getProtocol: {
		/**
		 * Returns the name of the protocol used in the current configuration.
		 *
		 * @returns Current configuration protocol name.
		 */
		(): string;
	}
	getReplyTo: {
		/**
		 * Returns the email addresses specified in the Reply-To field.
		 *
		 * @returns The email addresses.
		 */
		(): string;
	}
	getSocketFactoryClass: {
		/**
		 * Returns the socketFactory class of the current configuration.
		 *
		 * @returns Current configuration socketFactory class name
		 */
		(): string;
	}
	getSocketFactoryPort: {
		/**
		 * Returns the socketFactory port of the current configuration.
		 *
		 * @returns Current configuration socketFactory port.
		 */
		(): int;
	}
	getSubject: {
		/**
		 * Returns the email message subject.
		 *
		 * @returns The email subject.
		 */
		(): string;
	}
	getSubjectPrefix: {
		/**
		 * Returns the email message subject prefix.
		 *
		 * @returns The subject prefix.
		 */
		(): string;
	}
	getText: {
		/**
		 * Returns the text of the email message.
		 *
		 * @returns The text message.
		 */
		(): string;
	}
	getTo: {
		/**
		 * Returns the recipient's email address from the current configuration.
		 *
		 * @returns Email address.
		 */
		(): string;
	}
	getUsername: {
		/**
		 * Returns the current configuration username.
		 *
		 * @returns Username.
		 */
		(): string;
	}
	isDebug: {
		/**
		 * Returns whether the current object is in debug mode active.
		 *
		 * @returns Whether it is active or not.
		 */
		(): boolean;
	}
	isEnabled: {
		/**
		 * Returns whether the current configuration is active.
		 *
		 * @returns Whether it is active or not.
		 */
		(): boolean;
	}
	isQuitWait: {
		/**
		 * Returns whether in the current configuration the client should wait for the server's response to the QUIT command before closing the connection.
		 *
		 * @returns Whether or not to wait for a response.
		 */
		(): boolean;
	}
	isSSL: {
		/**
		 * Returns whether SSL is enabled in the current configuration.
		 *
		 * @returns Whether or not it is active.
		 */
		(): boolean;
	}
	isSocketFactoryFallback: {
		/**
		 * Returns whether the configuration should attempt to use the system default SocketFactory if the specified SocketFactory fails.
		 *
		 * @returns Whether or not it will be used.
		 */
		(): boolean;
	}
	isTLS: {
		/**
		 * Returns whether TLS is enabled in the current configuration.
		 *
		 * @returns Whether or not it is active.
		 */
		(): boolean;
	}
	setAuthMechanisms: {
		/**
		 * Defines which authentication mechanisms will be used in the current configuration.
		 *
		 * @param authMechanisms - Authentication mechanisms to be used in the current configuration.
		 * @returns Current SMTPConfig object.
		 */
		(authMechanisms: string): SMTPConfig;
	}
	setAuthNTLMDomain: {
		/**
		 * Defines the NTLM domain in the current configuration.
		 *
		 * @param authNTLMDomain - The NTLM domain.
		 * @returns Current SMTPConfig object.
		 */
		(authNTLMDomain: string): SMTPConfig;
	}
	setBcc: {
		/**
		 * Defines the email addresses in the BCC (Blind Carbon Copy) field.
		 *
		 * @param bcc - The email addresses.
		 * @returns Current SMTPConfig object.
		 */
		(bcc: string): SMTPConfig;
	}
	setCc: {
		/**
		 * Defines email addresses in the CC (Carbon Copy) field.
		 *
		 * @param cc - The email addresses.
		 * @returns Current SMTPConfig object.
		 */
		(cc: string): SMTPConfig;
	}
	setDebug: {
		/**
		 * Defines whether the current object is in debug mode active.
		 *
		 * @param debug - Whether it is active or not.
		 * @returns Current SMTPConfig object.
		 */
		(debug: boolean): SMTPConfig;
	}
	setEnabled: {
		/**
		 * Defines whether the current configuration is active.
		 *
		 * @param enabled - Whether it is active or not.
		 * @returns Current SMTPConfig object.
		 */
		(enabled: boolean): SMTPConfig;
	}
	setFrom: {
		/**
		 * Defines the sender email address of the current configuration.
		 *
		 * @param from - Email address.
		 * @returns Current SMTPConfig object.
		 */
		(from: string): SMTPConfig;
	}
	setHTML: {
		/**
		 * Defines the HTML code that will build the body of the email message.
		 *
		 * @param html - The HTML code.
		 * @returns Current SMTPConfig object.
		 */
		(html: string): SMTPConfig;
	}
	setHost: {
		/**
		 * Defines the host of the current configuration.
		 *
		 * @param host - Host to be defined.
		 * @returns Current SMTPConfig object.
		 */
		(host: string): SMTPConfig;
	}
	setMultipartSubtype: {
		/**
		 * Defines the subtype of the multipart email message.
		 *
		 * @param multipartSubtype - Message subtype.
		 * @returns Current SMTPConfig object.
		 */
		(multipartSubtype: string): SMTPConfig;
	}
	setPassword: {
		/**
		 * Defines the current configuration password.
		 *
		 * @param password - Password.
		 * @returns Current SMTPConfig object.
		 */
		(password: string): SMTPConfig;
	}
	setPort: {
		/**
		 * Defines the port of the current configuration.
		 *
		 * @param port - Port to be defined.
		 * @returns Current SMTPConfig object.
		 */
		(port: int): SMTPConfig;
	}
	setProtocol: {
		/**
		 * Defines the protocol used in the current configuration.
		 *
		 * @param protocol - Protocol to be defined.
		 * @returns Current SMTPConfig object.
		 */
		(protocol: string): SMTPConfig;
	}
	setQuitWait: {
		/**
		 * Defines whether in the current configuration the client must wait for the server's response to the QUIT command before closing the connection.
		 *
		 * @param quitWait - Whether or not to wait for a response.
		 * @returns Current SMTPConfig object.
		 */
		(quitWait: boolean): SMTPConfig;
	}
	setReplyTo: {
		/**
		 * Defines the email addresses specified in the Reply-To field.
		 *
		 * @param replyTo - The email addresses.
		 * @returns Current SMTPConfig object.
		 */
		(replyTo: string): SMTPConfig;
	}
	setSSL: {
		/**
		 * Defines whether SSL is enabled in the current configuration.
		 *
		 * @param ssl - Whether or not it is active.
		 * @returns Current SMTPConfig object.
		 */
		(ssl: boolean): SMTPConfig;
	}
	setSocketFactoryClass: {
		/**
		 * Defines the name of the class to be used in the current configuration's SocketFactory.
		 *
		 * @param socketFactoryClass - Name of the class to be used in the current configuration's SocketFactory.
		 * @returns Current SMTPConfig object.
		 */
		(socketFactoryClass: string): SMTPConfig;
	}
	setSocketFactoryFallback: {
		/**
		 * Defines whether the configuration should attempt to use the system default SocketFactory if the specified SocketFactory fails.
		 *
		 * @param ssl - Whether or not it will be used.
		 * @returns Current SMTPConfig object.
		 */
		(ssl: boolean): SMTPConfig;
	}
	setSocketFactoryPort: {
		/**
		 * Defines the port to be used in the current configuration's SocketFactory.
		 *
		 * @param socketFactoryPort - Port to be used in the current configuration's SocketFactory.
		 * @returns Current SMTPConfig object.
		 */
		(socketFactoryPort: int): SMTPConfig;
	}
	setSubject: {
		/**
		 * Defines the email message subject.
		 *
		 * @param subject - The email subject.
		 * @returns Current SMTPConfig object.
		 */
		(subject: string): SMTPConfig;
	}
	setSubjectPrefix: {
		/**
		 * Defines the email message subject prefix.
		 *
		 * @param subjectPrefix - The subject prefix.
		 * @returns Current SMTPConfig object.
		 */
		(subjectPrefix: string): SMTPConfig;
	}
	setTLS: {
		/**
		 * Defines whether TLS is enabled in the current configuration.
		 *
		 * @param ssl - Whether or not it is active.
		 * @returns Current SMTPConfig object.
		 */
		(ssl: boolean): SMTPConfig;
	}
	setText: {
		/**
		 * Defines the text of the email message.
		 *
		 * @param text - The text message.
		 * @returns Current SMTPConfig object.
		 */
		(text: string): SMTPConfig;
	}
	setTo: {
		/**
		 * Defines the recipient's email address of the current configuration.
		 *
		 * @param to - Email address.
		 * @returns Current SMTPConfig object.
		 */
		(to: string): SMTPConfig;
	}
	setUsername: {
		/**
		 * Defines the current configuration username.
		 *
		 * @param username - Username.
		 * @returns Current SMTPConfig object.
		 */
		(username: string): SMTPConfig;
	}
}
export default SMTPConfig;