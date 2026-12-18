import {} from '../types';

/**
 * SSHConfig
 * 
 * Definição da configuração do SSH.
*/
interface SSHConfig {
	getConnectTimeout: {
		/**
		 * Returns the connection timeout of the current object.
		 *
		 * @returns Connection timeout of the current object.
		 */
		(): int;
	}
	getHost: {
		/**
		 * Returns the host of the current object.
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
	getPublicKey: {
		/**
		 * Returns the public key of the current object.
		 *
		 * @returns Public key of the current object.
		 */
		(): string;
	}
	getUsername: {
		/**
		 * Returns the username of the current object.
		 *
		 * @returns Username of the current object.
		 */
		(): string;
	}
	isCompression: {
		/**
		 * Returns whether compression is active on the current object.
		 *
		 * @returns Whether or not it is active on the current object.
		 */
		(): boolean;
	}
	isDebug: {
		/**
		 * Returns whether the current object is in debug mode.
		 *
		 * @returns Whether the current object is in debug mode or not.
		 */
		(): boolean;
	}
	isEnabled: {
		/**
		 * Returns whether the current object is active.
		 *
		 * @returns Whether the current object is active or not.
		 */
		(): boolean;
	}
	setCompression: {
		/**
		 * Defines whether compression is active on the current object.
		 *
		 * @param compression - Whether or not it is active on the current object.
		 */
		(compression: boolean): void;
	}
	setConnectTimeout: {
		/**
		 * Defines the connection timeout of the current object.
		 *
		 * @param connectTimeout - Connection timeout to defines on the current object.
		 * @returns The current SSHConfig object.
		 */
		(connectTimeout: int): SSHConfig;
	}
	setDebug: {
		/**
		 * Defines whether the current object is in debug mode.
		 *
		 * @param debug - Whether the current object is in debug mode or not.
		 * @returns The current SSHConfig object.
		 */
		(debug: boolean): SSHConfig;
	}
	setEnabled: {
		/**
		 * Defines whether the current object is active.
		 *
		 * @param enabled - Whether the current object is active or not.
		 * @returns The current SSHConfig object.
		 */
		(enabled: boolean): SSHConfig;
	}
	setHost: {
		/**
		 * Defines the host of the current object.
		 *
		 * @param host - Host to defines on the current object.
		 * @returns The current SSHConfig object.
		 */
		(host: string): SSHConfig;
	}
	setPassword: {
		/**
		 * Defines the password of the current object.
		 *
		 * @param password - Password to defines on the current object.
		 * @returns The current SSHConfig object.
		 */
		(password: string): SSHConfig;
	}
	setPort: {
		/**
		 * Defines the port of the current object.
		 *
		 * @param port - Port to defines on the current object.
		 * @returns The current SSHConfig object.
		 */
		(port: int): SSHConfig;
	}
	setPublicKey: {
		/**
		 * Defines the public key of the current object.
		 *
		 * @param publicKey - Public key to defines on the current object.
		 */
		(publicKey: string): void;
	}
	setUsername: {
		/**
		 * Defines the username of the current object.
		 *
		 * @param username - Username to defines on the current object.
		 * @returns The current SSHConfig object.
		 */
		(username: string): SSHConfig;
	}
}
export default SSHConfig;