import {} from '../types';

/**
 * IMAPConfig
 * 
 * Configuring IMAP Configuration.
*/
interface IMAPConfig {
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
	getHost: {
		/**
		 * Returns the current configuration host.
		 *
		 * @returns Host of the current configuration.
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
		 * @returns Current IMAPConfig object.
		 */
		(authMechanisms: string): IMAPConfig;
	}
	setAuthNTLMDomain: {
		/**
		 * Defines the NTLM domain in the current configuration.
		 *
		 * @param authNTLMDomain - The NTLM domain.
		 * @returns Current IMAPConfig object.
		 */
		(authNTLMDomain: string): IMAPConfig;
	}
	setDebug: {
		/**
		 * Defines whether the current object is in debug mode active.
		 *
		 * @param debug - Whether it is active or not.
		 * @returns Current IMAPConfig object.
		 */
		(debug: boolean): IMAPConfig;
	}
	setEnabled: {
		/**
		 * Defines whether the current configuration is active.
		 *
		 * @param enabled - Whether it is active or not.
		 * @returns Current IMAPConfig object.
		 */
		(enabled: boolean): IMAPConfig;
	}
	setHost: {
		/**
		 * Defines the host of the current configuration.
		 *
		 * @param host - Host to be defined.
		 * @returns Current IMAPConfig object.
		 */
		(host: string): IMAPConfig;
	}
	setPassword: {
		/**
		 * Defines the current configuration password.
		 *
		 * @param password - Password.
		 * @returns Current IMAPConfig object.
		 */
		(password: string): IMAPConfig;
	}
	setPort: {
		/**
		 * Defines the port of the current configuration.
		 *
		 * @param port - Port to be defined.
		 * @returns Current IMAPConfig object.
		 */
		(port: int): IMAPConfig;
	}
	setProtocol: {
		/**
		 * Defines the protocol used in the current configuration.
		 *
		 * @param protocol - Protocol to be defined.
		 * @returns Current IMAPConfig object.
		 */
		(protocol: string): IMAPConfig;
	}
	setQuitWait: {
		/**
		 * Defines whether in the current configuration the client must wait for the server's response to the QUIT command before closing the connection.
		 *
		 * @param quitWait - Whether or not to wait for a response.
		 * @returns Current IMAPConfig object.
		 */
		(quitWait: boolean): IMAPConfig;
	}
	setSSL: {
		/**
		 * Defines whether SSL is enabled in the current configuration.
		 *
		 * @param ssl - Whether or not it is active.
		 * @returns Current IMAPConfig object.
		 */
		(ssl: boolean): IMAPConfig;
	}
	setSocketFactoryClass: {
		/**
		 * Defines the name of the class to be used in the current configuration's SocketFactory.
		 *
		 * @param socketFactoryClass - Name of the class to be used in the current configuration's SocketFactory.
		 * @returns Current IMAPConfig object.
		 */
		(socketFactoryClass: string): IMAPConfig;
	}
	setSocketFactoryFallback: {
		/**
		 * Defines whether the configuration should attempt to use the system default SocketFactory if the specified SocketFactory fails.
		 *
		 * @param ssl - Whether or not it will be used.
		 * @returns Current IMAPConfig object.
		 */
		(ssl: boolean): IMAPConfig;
	}
	setSocketFactoryPort: {
		/**
		 * Defines the port to be used in the current configuration's SocketFactory.
		 *
		 * @param socketFactoryPort - Port to be used in the current configuration's SocketFactory.
		 * @returns Current SMTPConfig object.
		 */
		(socketFactoryPort: int): IMAPConfig;
	}
	setTLS: {
		/**
		 * Defines whether TLS is enabled in the current configuration.
		 *
		 * @param ssl - Whether or not it is active.
		 * @returns Current IMAPConfig object.
		 */
		(ssl: boolean): IMAPConfig;
	}
	setUsername: {
		/**
		 * Defines the current configuration username.
		 *
		 * @param username - Username.
		 * @returns Current IMAPConfig object.
		 */
		(username: string): IMAPConfig;
	}
}
export default IMAPConfig;