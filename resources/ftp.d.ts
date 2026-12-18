import {org} from '../types';
import FTPConfig from '../objects/FTPConfig';
import Values from '../objects/Values';
import OutputStream from '../objects/OutputStream';
import File from '../objects/File';
import FTPFile from '../objects/FTPFile';
import InputStream from '../objects/InputStream';
import _storage from './storage';

/**
 * FTP
 * 
 * FTP client feature.
*/
interface FTP {
	abort: {
		/**
		 *  Abort the current data transfer operation
		 *
		 * @returns The current FTP resource.
		 */
		(): FTP;
	}
	changeToParentDirectory: {
		/**
		 * Switches to the previous folder where it should be used to perform operations.
		 *
		 * @returns The current FTP resource.
		 */
		(): FTP;
	}
	changeWorkingDirectory: {
		/**
		 * Defines the remote path that should be used to perform operations.
		 *
		 * @param remotePath - Path on the server to perform the work.
		 * @returns The current FTP resource.
		 */
		(remotePath: string): FTP;
	}
	close: {
		/**
		 * Closes the FTP connection to the server.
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
		(): FTPConfig;
		/**
		 * Starts a new configuration of its own.
		 *
		 * @param config - Configuration definition data structure.
		 * @returns Configuration object loaded from received data.
		 */
		(config: Values): FTPConfig;
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current FTP object.
		 */
		(config: FTPConfig): FTP;
	}
	connect: {
		/**
		 * Starts connecting to the server via FTP.
		 *
		 * @returns The current FTP resource.
		 */
		(): FTP;
	}
	createDirectory: {
		/**
		 * Creates a folder in the server.
		 *
		 * @param remotePath - Server path where the folder should be created.
		 * @returns The current FTP resource.
		 */
		(remotePath: string): FTP;
	}
	deleteDirectory: {
		/**
		 * Deletes a folder in the server.
		 *
		 * @param remotePath - Server path where the folder should be removed.
		 * @returns The current FTP resource.
		 */
		(remotePath: string): FTP;
	}
	deleteFile: {
		/**
		 * Deletes a file in the server.
		 *
		 * @param remotePath - Server path where the file should be removed.
		 * @returns The current FTP resource.
		 */
		(remotePath: string): FTP;
	}
	disconnect: {
		/**
		 * Performs FTP disconnection from the server.
		 *
		 * @returns The current FTP resource.
		 */
		(): FTP;
	}
	download: {
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, destination: OutputStream): FTP;
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, destination: File): FTP;
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, destination: typeof _storage): FTP;
	}
	downloadBytes: {
		/**
		 * Obtain a byte array as content from a file server.
		 *
		 * @param remotePath - File path in the server.
		 * @returns Byte array with the remote file content in the server.
		 */
		(remotePath: string): byte[];
	}
	downloadText: {
		/**
		 * Obtain a text content of a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @returns Text content of the remote file in the server.
		 */
		(remotePath: string): string;
		/**
		 * Obtain a text content of a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param charset - Encoding code of the characters.
		 * @returns Text content of the remote file in the server.
		 */
		(remotePath: string, charset: string): string;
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
		 * @returns Current FTP object.
		 */
		(enabled: boolean): FTP;
	}
	getClient: {
		/**
		 * Gets the base FTP client.
		 *
		 * @returns Original base FTP client
		 */
		(): org.netuno.psamata.ftp.FTPClient;
	}
	getConfig: {
		/**
		 * Gets the configuration that is being used.
		 *
		 * @returns Object of the active configuration.
		 */
		(): FTPConfig;
	}
	getWorkingDirectory: {
		/**
		 * Gets the current remote working path where operations are being performed.
		 *
		 * @returns The full remote path being used.
		 */
		(): string;
	}
	init: {
		/**
		 * Starts a new instance of FTP using the FTP configuration of the `default` key.
		 *
		 * @returns The new instance of the FTP resource based on the `default` FTP configuration.
		 */
		(): FTP;
		/**
		 * Starts a new instance of FTP from a specific configuration.
		 *
		 * @param configKey - Key of the FTP configuration that will be used.
		 * @returns The new instance of the FTP resource based on the specified FTP configuration.
		 */
		(configKey: string): FTP;
		/**
		 * Starts a new instance of FTP from a configuration that is defined in its own configuration object.
		 *
		 * @param config - Configuration that will be used.
		 * @returns The new instance of the FTP resource based on the defined configuration.
		 */
		(config: FTPConfig): FTP;
	}
	isEnabled: {
		/**
		 * Checks if it is enabled.
		 *
		 * @returns Result whether or not it is activated.
		 */
		(): boolean;
	}
	list: {
		/**
		 * List of items in a server folder.
		 *
		 * @param remotePath - Folder path in the server.
		 * @returns The list of itens into the server path.
		 */
		(remotePath: string): FTPFile[];
	}
	rename: {
		/**
		 * Renames a file or folder on the server.
		 *
		 * @param oldPath - Path on the server that should be renamed.
		 * @param newPath - The destination path on the server.
		 * @returns The current FTP resource.
		 */
		(oldPath: string, newPath: string): FTP;
	}
	sendCommand: {
		/**
		 * Sends a specific command.
		 *
		 * @param command - Command that must be sent.
		 * @returns Command result.
		 */
		(command: string): int;
		/**
		 * Sends a specific command with additional arguments required for the FTP command.
		 *
		 * @param command - Command that must be sent.
		 * @param args - Additional arguments.
		 * @returns Command result.
		 */
		(command: string, args: string): int;
	}
	sendSiteCommand: {
		/**
		 * Send a site specific command.
		 *
		 * @param command - Command that must be sent.
		 * @returns The current FTP resource.
		 */
		(command: string): FTP;
	}
	setConfig: {
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current FTP object.
		 */
		(config: FTPConfig): FTP;
	}
	setEnabled: {
		/**
		 * Sets whether it is enabled.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current FTP object.
		 */
		(enabled: boolean): FTP;
	}
	upload: {
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, source: InputStream): FTP;
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, source: File): FTP;
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, source: typeof _storage): FTP;
	}
	uploadBytes: {
		/**
		 * Sends a byte array to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param bytes - Array of bytes.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, bytes: byte[]): FTP;
	}
	uploadText: {
		/**
		 * Sends a text content to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param text - Text content.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, text: string): FTP;
		/**
		 * Sends a text content to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param text - Text content.
		 * @param charset - Encoding code of the characters.
		 * @returns The current FTP resource.
		 */
		(remotePath: string, text: string, charset: string): FTP;
	}
}
declare const _ftp: FTP;
export default _ftp;