import {java} from '../types';
import InputStream from './InputStream';
import OutputStream from './OutputStream';

/**
 * File
 * 
 * O objeto File é utilizado para interagir com ficheiros e pastas.
*/
interface File {
	available: {
		/**
		 * Returns the number of bytes required to read the file.
		 *
		 */
		(): long;
	}
	baseName: {
		/**
		 * Returns the base name of the present file
		 *
		 */
		(): string;
	}
	bufferedReader: {
		(): java.io.BufferedReader;
		(bufferSize: int): java.io.BufferedReader;
		(bufferSize: int, charset: string): java.io.BufferedReader;
		(bufferSize: int, charset: java.nio.charset.Charset): java.io.BufferedReader;
		(charset: string): java.io.BufferedReader;
		(charset: java.nio.charset.Charset): java.io.BufferedReader;
	}
	bytes: {
		/**
		 * Returns the number of estimated bytes left to read a file
		 *
		 */
		(): byte[];
	}
	contentType: {
		(): string;
		(contentType: string): File;
	}
	copy: {
		/**
		 * Copies the file to the inserted path
		 *
		 * @param destPath - Path where to copy the file/directory.
		 */
		(destPath: string): boolean;
		/**
		 * Copies the file of the inserted path with override option if exists a file
		 *
		 * @param destPath - Path where to copy the file/directory.
		 * @param override - Override if exists a file already.
		 */
		(destPath: string, override: boolean): boolean;
	}
	copyFiles: {
		/**
		 * Copies the files by the inserted extension to the inserted path.
		 *
		 * @param destPath - Path where to copy the file/directory.
		 * @param extension - File extension.
		 */
		(destPath: string, extension: string): boolean;
	}
	delete: {
		/**
		 * Delete the file or folder if it is empty.
		 *
		 */
		(): boolean;
	}
	deleteAll: {
		/**
		 * Delete everything inside the folder, including all subfolders and files.
		 *
		 */
		(): boolean;
	}
	deleteAllFiles: {
		/**
		 * Deletes all files within the folder structure including subfolders.
		 *
		 */
		(): boolean;
		/**
		 * Delete all files by extension, within the folder structure including subfolders.
		 *
		 */
		(extension: string): boolean;
	}
	deleteFiles: {
		/**
		 * It only deletes files within the folder; it does not delete files in subfolders.
		 *
		 */
		(): boolean;
		/**
		 * It only deletes files with the extension within the folder, and does not delete any files in subfolders.
		 *
		 * @param stringExtension - String extension of the file.
		 */
		(stringExtension: string): boolean;
	}
	ensureJail: {
		(jailPath: string): File;
	}
	exists: {
		/**
		 * Returns a boolean result that verify if the inserted path exists
		 *
		 */
		(): boolean;
	}
	extension: {
		(): string;
	}
	fullPath: {
		/**
		 * Allows to get the complete path of the file.
		 *
		 */
		(): string;
	}
	fullURI: {
		(): string;
	}
	getBaseName: {
		/**
		 * Returns the base name of the present file
		 *
		 */
		(): string;
	}
	getBytes: {
		/**
		 * Returns the number of estimated bytes left to read a file
		 *
		 */
		(): byte[];
	}
	getContentType: {
		(): string;
	}
	getExtension: {
		(): string;
	}
	getFullPath: {
		/**
		 * Returns the full path until the present file
		 *
		 */
		(): string;
	}
	getInput: {
		(): InputStream;
	}
	getInputStream: {
		/**
		 * Returns the number of estimated bytes
		 *
		 */
		(): InputStream;
	}
	getName: {
		/**
		 * Returns the name of a file
		 *
		 */
		(): string;
		/**
		 * Returns the name of a file in the inserted path
		 *
		 * @param path - Path to the file/directory.
		 */
		(path: string): string;
	}
	getOutput: {
		(): OutputStream;
	}
	getOutputStream: {
		(): OutputStream;
	}
	getPath: {
		/**
		 * Returns the path
		 *
		 */
		(): string;
	}
	getPhysicalPath: {
		/**
		 * Allows to get the path of the file.
		 *
		 */
		(): string;
	}
	getSequenceName: {
		/**
		 * Returns the name of the inserted file with a sequence number if the file already exists with the original name
		 *
		 * @param targetPath - Path to the file/directory.
		 * @param fileName - Name of the file.
		 */
		(targetPath: java.io.File, fileName: string): string;
		/**
		 * Returns the name of the inserted file with a sequence number if the file already exists with the original name
		 *
		 * @param targetPath - Path to the file/directory.
		 * @param fileName - Name of the file.
		 */
		(targetPath: string, fileName: string): string;
	}
	inMemoryFile: {
		(): boolean;
	}
	input: {
		(): InputStream;
	}
	inputStream: {
		/**
		 * Returns the number of estimated bytes
		 *
		 */
		(): InputStream;
	}
	isBaseName: {
		(baseName: string): boolean;
	}
	isDirectory: {
		/**
		 * Returns a boolean result that verify if the inserted path is a directory
		 *
		 */
		(): boolean;
	}
	isExtension: {
		(extension: string): boolean;
	}
	isFile: {
		/**
		 * Returns a boolean result that verify if the inserted path is a file
		 *
		 */
		(): boolean;
	}
	isInMemoryFile: {
		(): boolean;
	}
	isJail: {
		/**
		 * Does a authentication if the file has his location limited to another folder
		 *
		 */
		(): boolean;
	}
	lastModified: {
		/**
		 * Returns the hour that the file of the inserted path was last modified
		 *
		 */
		(): long;
	}
	list: {
		/**
		 * Returns a list of all the files and directories on the inserted path
		 *
		 */
		(): File[];
	}
	mkdir: {
		/**
		 * Creates a directory in the present path.
		 *
		 */
		(): boolean;
	}
	mkdirs: {
		(): boolean;
	}
	name: {
		/**
		 * Returns the name of a file
		 *
		 */
		(): string;
	}
	output: {
		(): OutputStream;
	}
	outputStream: {
		(): OutputStream;
	}
	path: {
		/**
		 * Returns the path of the file/directory
		 *
		 * @returns Returns a boolean verification of the existence of the file and tracks it folder location.
		 */
		(): string;
	}
	physicalPath: {
		/**
		 * Allows to get the path of the file.
		 *
		 */
		(): string;
	}
	reader: {
		(): java.io.Reader;
	}
	readerBOM: {
		(): java.io.Reader;
		(charsetName: string): java.io.Reader;
	}
	rename: {
		/**
		 * Renames a file with the new name inserted
		 *
		 * @param newName - New name to rename the file.
		 */
		(newName: string): boolean;
	}
	renameTo: {
		/**
		 * Renames the file of the inserted file
		 *
		 * @param destPath - Path to the file/directory.
		 */
		(destPath: string): boolean;
	}
	save: {
		/**
		 * Saves the file in the inserted path
		 *
		 * @param path - Path of the file.
		 */
		(path: java.lang.Object): void;
		/**
		 * Saves the file in the inserted path
		 *
		 * @param path - Path where to save the file.
		 */
		(path: string): void;
	}
	sequenceName: {
		/**
		 * Returns the name of the inserted file with a sequence number if the file already exists with the original name
		 *
		 * @param targetPath - Path to the file/directory.
		 * @param fileName - Name of the file.
		 */
		(targetPath: java.io.File, fileName: string): string;
		/**
		 * Returns the name of the inserted file with a sequence number if the file already exists with the original name
		 *
		 * @param targetPath - Path to the file/directory.
		 * @param fileName - Name of the file.
		 */
		(targetPath: string, fileName: string): string;
	}
	setContentType: {
		(contentType: string): File;
	}
	size: {
		(): long;
	}
	sizeGB: {
		(): double;
	}
	sizeKB: {
		(): double;
	}
	sizeMB: {
		(): double;
	}
	uri: {
		(): string;
	}
	writer: {
		(): java.io.Writer;
	}
}
export default File;