import {} from '../types';
import OutputStream from './OutputStream';
import File from './File';
import SSHFile from './SSHFile';
import InputStream from './InputStream';

/**
 * SSHSFTP
 * 
 * Cliente SFTP utilizado com o SSH.
*/
interface SSHSFTP {
	close: {
		/**
		 * Closes the SFTP current session.
		 *
		 */
		(): void;
	}
	closed: {
		/**
		 * Checks if the SFTP session is still open.
		 *
		 * @returns True if it is open.
		 */
		(): boolean;
	}
	createDirectories: {
		/**
		 * Creates the path of folders in the server.
		 *
		 * @param remotePath - Server path where the folder structure should be created.
		 * @returns The current SFTP client.
		 */
		(remotePath: string): SSHSFTP;
	}
	createDirectory: {
		/**
		 * Creates a folder in the server.
		 *
		 * @param remotePath - Server path where the folder should be created.
		 * @returns The current SFTP client.
		 */
		(remotePath: string): SSHSFTP;
	}
	deleteDirectory: {
		/**
		 * Deletes a folder in the server.
		 *
		 * @param remotePath - Server path where the folder should be removed.
		 * @returns The current SFTP client.
		 */
		(remotePath: string): SSHSFTP;
	}
	deleteFile: {
		/**
		 * Deletes a file in the server.
		 *
		 * @param remotePath - Server path where the file should be removed.
		 * @returns The current SFTP client.
		 */
		(remotePath: string): SSHSFTP;
	}
	download: {
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, destination: OutputStream): SSHSFTP;
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, destination: File): SSHSFTP;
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
	isClosed: {
		/**
		 * Checks if the SFTP session is still open.
		 *
		 * @returns True if it is open.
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
		(remotePath: string): SSHFile[];
	}
	size: {
		/**
		 * Obtains the file size in the server.
		 *
		 * @param remotePath - Server path where the file is.
		 * @returns The file size.
		 */
		(remotePath: string): long;
	}
	upload: {
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, source: InputStream): SSHSFTP;
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, source: File): SSHSFTP;
	}
	uploadBytes: {
		/**
		 * Sends a byte array to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param bytes - Array of bytes.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, bytes: byte[]): SSHSFTP;
	}
	uploadText: {
		/**
		 * Sends a text content to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param text - Text content.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, text: string): SSHSFTP;
		/**
		 * Sends a text content to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param text - Text content.
		 * @param charset - Encoding code of the characters.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, text: string, charset: string): SSHSFTP;
	}
}
export default SSHSFTP;