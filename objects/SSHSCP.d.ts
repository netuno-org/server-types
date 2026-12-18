import {} from '../types';
import OutputStream from './OutputStream';
import File from './File';
import InputStream from './InputStream';

/**
 * SSHSCP
 * 
 * Cliente SCP utilizado com o SSH.
*/
interface SSHSCP {
	close: {
		/**
		 * Closes the SCP current session.
		 *
		 */
		(): void;
	}
	closed: {
		/**
		 * Checks if the SCP session is still open.
		 *
		 * @returns True if it is open.
		 */
		(): boolean;
	}
	download: {
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, destination: OutputStream): SSHSCP;
		/**
		 * Copies a server file to a local file.
		 *
		 * @param remotePath - File path in the server.
		 * @param destination - Local file of destination to store the remote content.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, destination: File): SSHSCP;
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
		 * Checks if the SCP session is still open.
		 *
		 * @returns True if it is open.
		 */
		(): boolean;
	}
	upload: {
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, source: InputStream): SSHSCP;
		/**
		 * Sends the file data to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param source - Local file as the source.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, source: File): SSHSCP;
	}
	uploadBytes: {
		/**
		 * Sends a byte array to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param bytes - Array of bytes.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, bytes: byte[]): SSHSCP;
	}
	uploadText: {
		/**
		 * Sends a text content to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param text - Text content.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, text: string): SSHSCP;
		/**
		 * Sends a text content to be saved in a server file.
		 *
		 * @param remotePath - File path in the server.
		 * @param text - Text content.
		 * @param charset - Encoding code of the characters.
		 * @returns The current SFTP client.
		 */
		(remotePath: string, text: string, charset: string): SSHSCP;
	}
}
export default SSHSCP;