import {} from '../types';

/**
 * SSHFile
 * 
 * Dados de um ficheiro via SSH.
*/
interface SSHFile {
	getName: {
		/**
		 * Returns the file name.
		 *
		 * @returns The file name.
		 */
		(): string;
	}
	getParent: {
		/**
		 * Returns parent name of the file.
		 *
		 * @returns The parent name of the file.
		 */
		(): string;
	}
	getPath: {
		/**
		 * Returns path of the file.
		 *
		 * @returns Path of the file.
		 */
		(): string;
	}
	isDirectory: {
		/**
		 * Returns whether it is a directory.
		 *
		 * @returns Whether it is a directory or not.
		 */
		(): boolean;
	}
	isRegularFile: {
		/**
		 * Returns whether it is a regular file, that is, it is not a directory, symbolic link or any other type of special file.
		 *
		 * @returns Whether it is a regular file or not.
		 */
		(): boolean;
	}
	setDirectory: {
		/**
		 * Defines whether it is a directory.
		 *
		 * @param directory - Whether or not it is a directory.
		 */
		(directory: boolean): void;
	}
	setName: {
		/**
		 * Defines the file name.
		 *
		 * @param name - Name to be defined.
		 */
		(name: string): void;
	}
	setParent: {
		/**
		 * Defines the parent name of the file.
		 *
		 * @param parentName - Parent name to be defined.
		 */
		(parentName: string): void;
	}
	setPath: {
		/**
		 * Defines the path of the file.
		 *
		 * @param path - Path to be defined.
		 */
		(path: string): void;
	}
	setRegularFile: {
		/**
		 * Defines whether it is a regular file, that is, it is not a directory, symbolic link or any other type of special file.
		 *
		 * @param directory - Whether or not it is a regular file.
		 */
		(directory: boolean): void;
	}
}
export default SSHFile;