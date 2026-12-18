import {} from '../types';

/**
 * FTPConfig
 * 
 * Definição da configuração do FTP.
*/
interface FTPConfig {
	getConnectTimeout: {
		/**
		 * Returns the conection timeout of the current object.
		 *
		 * @returns conection timeout of the current object.
		 */
		(): int;
	}
	getHost: {
		/**
		 * Returns host of the current object.
		 *
		 * @returns Host of the current object.
		 */
		(): string;
	}
	getPassword: {
		/**
		 * Returns the password of the current object.
		 *
		 * @returns Password of the current object.
		 */
		(): string;
	}
	getPort: {
		/**
		 * Returns the port of the current object.
		 *
		 * @returns Port of the current object.
		 */
		(): int;
	}
	getUsername: {
		/**
		 * Returns the username of the current object.
		 *
		 * @returns Username of the current object.
		 */
		(): string;
	}
	isDebug: {
		/**
		 * Returns whether debugging is active or not.
		 *
		 * @returns Whether debugging is active or not.
		 */
		(): boolean;
	}
	isEnabled: {
		/**
		 * Returns the state of the object, whether it is not activated.
		 *
		 * @returns Results whether the object is active or not.
		 */
		(): boolean;
	}
	isPassiveMode: {
		/**
		 * Returns whether modo passivo is active on the current object.
		 *
		 * @returns Whether it is active or inactive on the current object.
		 */
		(): boolean;
	}
	isSSL: {
		/**
		 * Returns whether SSL is active on the current object.
		 *
		 * @returns Whether it is active or inactive on the current object.
		 */
		(): boolean;
	}
	isSecureImplicit: {
		/**
		 * Returns whether FTPS implícito is active on the current object.
		 *
		 * @returns Whether it is active or inactive on the current object.
		 */
		(): boolean;
	}
	isTLS: {
		/**
		 * Returns whether TSL is active on the current object.
		 *
		 * @returns Whether it is active or inactive on the current object.
		 */
		(): boolean;
	}
	setConnectTimeout: {
		/**
		 * Defines the conection timeout of the current object.
		 *
		 * @param conectionTimeout - Conection timeout to be defined.
		 * @returns Returns the current object.
		 */
		(conectionTimeout: int): FTPConfig;
	}
	setDebug: {
		/**
		 * Defines whether it is activated or not.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current object.
		 */
		(enabled: boolean): FTPConfig;
	}
	setEnabled: {
		/**
		 * Defines the state of the object, whether it is activated or not.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current object.
		 */
		(enabled: boolean): FTPConfig;
	}
	setHost: {
		/**
		 * Defines the host of the current object.
		 *
		 * @param host - Host to be defined.
		 * @returns Returns the current object.
		 */
		(host: string): FTPConfig;
	}
	setPassiveMode: {
		/**
		 * Defines whether modo passivo is active or inactive on the current object.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Returns the current object.
		 */
		(enabled: boolean): FTPConfig;
	}
	setPassword: {
		/**
		 * Defines the password of the current object.
		 *
		 * @param password - Password to be defined.
		 * @returns Returns the current object.
		 */
		(password: string): FTPConfig;
	}
	setPort: {
		/**
		 * Defines the port of the current object.
		 *
		 * @param port - Port to be defined.
		 * @returns Returns the current object.
		 */
		(port: int): FTPConfig;
	}
	setSSL: {
		/**
		 * Defines whether SSL is active or inactive on the current object.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Returns the current object.
		 */
		(enabled: boolean): FTPConfig;
	}
	setSecureImplicit: {
		/**
		 * Defines whether FTPS implícito is active or inactive on the current object.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Returns the current object.
		 */
		(enabled: boolean): FTPConfig;
	}
	setTLS: {
		/**
		 * Defines whether TSL is active or inactive on the current object.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Returns the current object.
		 */
		(enabled: boolean): FTPConfig;
	}
	setUsername: {
		/**
		 * Defines the username of the current object.
		 *
		 * @param username - Username to be defined.
		 * @returns Returns the current object.
		 */
		(username: string): FTPConfig;
	}
}
export default FTPConfig;