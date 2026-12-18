import {java} from '../types';
import File from '../objects/File';
import InputStream from '../objects/InputStream';
import OutputStream from '../objects/OutputStream';

/**
 * Storage
 * 
 * Application file management resources that are located in the `storage` folder.
*/
interface Storage {
	absolutePath: {
		/**
		 * Gets the absolute path to the storage being used.
		 *
		 * @returns The absolute storage path.
		 */
		(): string;
	}
	database: {
		/**
		 * Starts a new storage for the folder where the files of a table that represent a form are.
		 *
		 * @param table - Name of the table that is also the name of the form.
		 * @returns New storage started for the database table.
		 */
		(table: string): Storage;
		/**
		 * Starts a new storage for the folder where the files of a specific column of a table are located that represents a field of a form.
		 *
		 * @param table - Name of the table that is also the name of the form.
		 * @param field - Column name which is also the same as the field name on the form.
		 * @returns New storage started for a database table column.
		 */
		(table: string, field: string): Storage;
		/**
		 * Starts a new storage for a specific path where the files for a specific column of a table are located that represent a field on a form.
		 *
		 * @param table - Name of the table that is also the name of the form.
		 * @param field - Column name which is also the same as the field name on the form.
		 * @param subpath - Relative additional path, usually the name of the file, but it can be a more complex path.
		 * @returns New storage started for the specific path from a column in a database table.
		 */
		(table: string, field: string, subpath: string): Storage;
		/**
		 * Starts a new storage for a specific path where the files for a specific column of a table are located that represent a field on a form.
		 *
		 * @param table - Name of the table that is also the name of the form.
		 * @param field - Column name which is also the same as the field name on the form.
		 * @param subpath - Relative additional path, usually the name of the file, but it can be a more complex path.
		 * @param fileName - Possibility to add the file name separately if there is a very complex, very unusual path structure.
		 * @returns New storage started for the specific path from a column in a database table.
		 */
		(table: string, field: string, subpath: string, fileName: string): Storage;
	}
	ensurePath: {
		/**
		 * Ensures that the folder path exists in the storage; if it doesn't, it will be created.
		 *
		 * @returns The storage instance itself.
		 */
		(): Storage;
	}
	extension: {
		/**
		 * Gets the file extension.
		 *
		 * @returns The file extension.
		 */
		(): string;
	}
	file: {
		/**
		 * Object for manipulating the file located in the storage being used.
		 *
		 * @returns It allows to interact with the file physically.
		 */
		(): File;
	}
	filesystem: {
		/**
		 * Starts a new storage for a specific filesystem path within the storage.
		 *
		 * @param folder - Name of the folder inside the `storage/filesystem`, it will usually be public, private or server.
		 * @param subpath - Relative additional path, usually the name of the file, but it can be a more complex path.
		 * @returns New storage started for the specific path from the storage filesystem.
		 */
		(folder: string, subpath: string): Storage;
		/**
		 * Starts a new storage for a specific filesystem path within the storage.
		 *
		 * @param folder - Name of the folder inside the `storage/filesystem`, it will usually be public, private or server.
		 * @param subpath - Relative additional path, usually the name of the file, but it can be a more complex path.
		 * @param fileName - Possibility to add the file name separately if there is a very complex path structure.
		 * @returns New storage started for the specific path from the storage filesystem.
		 */
		(folder: string, subpath: string, fileName: string): Storage;
	}
	folder: {
		/**
		 * Object for manipulating the folder located in the storage being used.
		 *
		 * @returns It allows to interact with the folder physically.
		 */
		(): File;
	}
	fullPath: {
		/**
		 * Gets the full path to the storage being used.
		 *
		 * @returns The full storage path.
		 */
		(): string;
	}
	getBase: {
		/**
		 * Gets the base path of the storage being used.
		 *
		 * @returns The base path of the storage.
		 */
		(): string;
	}
	getInput: {
		/**
		 * Gets the input object from Netuno for the storage being used.
		 *
		 * @returns Data input object from Netuno to the storage in use.
		 */
		(): InputStream;
	}
	getInputStream: {
		/**
		 * Gets the Java input object for the storage being used.
		 *
		 * @returns Java data input object for the storage in use.
		 */
		(): InputStream;
	}
	getOutput: {
		/**
		 * Gets the output object from Netuno for the storage being used.
		 *
		 * @returns Data output object from Netuno to the storage in use.
		 */
		(): OutputStream;
	}
	getOutputStream: {
		/**
		 * Gets the Java output object for the storage being used.
		 *
		 * @returns Java data output object for the storage in use.
		 */
		(): OutputStream;
	}
	input: {
		/**
		 * Gets the input object from Netuno for the storage being used.
		 *
		 * @returns Data input object from Netuno to the storage in use.
		 */
		(): InputStream;
	}
	inputStream: {
		/**
		 * Gets the Java input object for the storage being used.
		 *
		 * @returns Java data input object for the storage in use.
		 */
		(): InputStream;
	}
	isDatabase: {
		/**
		 * Whether storage is defined in the database folder.
		 *
		 * @returns If you are using the database folder.
		 */
		(): boolean;
	}
	isExtension: {
		/**
		 * Checks whether the file name contains the extension.
		 *
		 * @param extension - File name extension.
		 * @returns Whether the file contains the defined extension.
		 */
		(extension: string): boolean;
	}
	isFile: {
		/**
		 * Checks whether it is a file.
		 *
		 * @returns If is a file.
		 */
		(): boolean;
	}
	isFileSystem: {
		/**
		 * Whether storage is defined in the filesystem folder.
		 *
		 * @returns If you are using the filesystem folder.
		 */
		(): boolean;
	}
	isFileSystemPrivate: {
		/**
		 * Whether storage is defined in the filesystem's private folder.
		 *
		 * @returns If you are using the filesystem's private folder.
		 */
		(): boolean;
	}
	isFileSystemPublic: {
		/**
		 * Whether storage is defined in the filesystem's public folder.
		 *
		 * @returns If you are using the filesystem's public folder.
		 */
		(): boolean;
	}
	isFileSystemServer: {
		/**
		 * Whether storage is defined in the filesystem's server folder.
		 *
		 * @returns If you are using the filesystem server folder.
		 */
		(): boolean;
	}
	isFolder: {
		/**
		 * Checks whether it is a folder.
		 *
		 * @returns If is a folder.
		 */
		(): boolean;
	}
	newRandomFile: {
		/**
		 * Generates a new storage from the current storage but for a file with a random name that does not yet exist and thus can be saved without conflicts.
		 *
		 * @param extension - File name extension.
		 * @returns New storage for a new file with a non-existent random name.
		 */
		(extension: string): Storage;
	}
	output: {
		/**
		 * Gets the output object from Netuno for the storage being used.
		 *
		 * @returns Data output object from Netuno to the storage in use.
		 */
		(): OutputStream;
	}
	outputStream: {
		/**
		 * Gets the Java output object for the storage being used.
		 *
		 * @returns Java data output object for the storage in use.
		 */
		(): OutputStream;
	}
	path: {
		/**
		 * Retrieves the manipulation object for the path in storage that is being used.
		 *
		 * @returns It allows to interact with the path physically.
		 */
		(): File;
	}
	reader: {
		/**
		 * Gets the input object as Java text for the storage being used.
		 *
		 * @returns Input object as Java text for the storage in use.
		 */
		(): java.io.Reader;
	}
	readerBOM: {
		/**
		 * Gets the data entry object as BOM text (byte order mark) from Java for the storage being used.
		 *
		 * @returns Java text input object (_BOM_) for the storage in use.
		 */
		(): java.io.Reader;
		/**
		 * Gets the data entry object as BOM text (byte order mark) from Java for the storage being used.
		 *
		 * @param charset - Character encoding type code such as:
		 *   - US-ASCII
		 *   - ISO-8859-1
		 *   - UTF-8
		 *   - UTF-16BE
		 *   - UTF-16LE
		 *   - UTF-16
		 * @returns Java text input object (_BOM_) for the storage in use.
		 */
		(charset: string): java.io.Reader;
	}
	saveFile: {
		/**
		 * Save the file in the current storage path.
		 *
		 * @param file - File that will be saved in the current storage.
		 */
		(file: File): void;
	}
	setBase: {
		/**
		 * Defines the base path of the storage to be used.
		 *
		 * @param base - The base path of the storage.
		 * @returns Whether the path is valid and has been defined.
		 */
		(base: string): boolean;
	}
	subpath: {
		/**
		 * Gets the subpath of the storage being used.
		 *
		 * @returns The subpath of the storage.
		 */
		(): string;
	}
	url: {
		/**
		 * Gets the URL of the storage being used.
		 *
		 * @returns The URL for the storage.
		 */
		(): string;
	}
	writer: {
		/**
		 * Gets the output object as Java text for the storage being used.
		 *
		 * @returns Output object as Java text for the storage in use.
		 */
		(): java.io.Writer;
	}
}
declare const _storage: Storage;
export default _storage;