import {} from '../types';
import File from '../objects/File';
import ProcessLauncher from '../objects/ProcessLauncher';

/**
 * OS
 * 
 * Performs the execution of commands in the operating system, manipulation of files and folders.
*/
interface OS {
	file: {
		/**
		 * Gets the object of manipulation of files and folders relative to the passed path, in this case the path must be a **file**.
		 *
		 * @param path - The path of **folder** that the manipulation object should obtain.
		 * @returns Instance of the file and folder manipulation object relative to the passed path, in this case a **file**.
		 */
		(path: string): File;
	}
	folder: {
		/**
		 * Gets the object of manipulation of folders and files relative to the passed path, in this case the path must be a **folder**.
		 *
		 * @param path - The path of **folder** that the manipulation object should obtain.
		 * @returns Instance of the file and folder manipulation object relative to the passed path, in this case a **folder**.
		 */
		(path: string): File;
	}
	getFile: {
		/**
		 * Gets the object of manipulation of files and folders relative to the passed path, in this case the path must be a **file**.
		 *
		 * @param path - The path of **folder** that the manipulation object should obtain.
		 * @returns Instance of the file and folder manipulation object relative to the passed path, in this case a **file**.
		 */
		(path: string): File;
	}
	getFolder: {
		/**
		 * Gets the object of manipulation of folders and files relative to the passed path, in this case the path must be a **folder**.
		 *
		 * @param path - The path of **folder** that the manipulation object should obtain.
		 * @returns Instance of the file and folder manipulation object relative to the passed path, in this case a **folder**.
		 */
		(path: string): File;
	}
	getName: {
		/**
		 * Gets the name of the operating system.
		 *
		 * @returns The name of the operating system.
		 */
		(): string;
	}
	getPath: {
		/**
		 * Provides the file manipulation object for the path in the system.
		 *
		 * @example
		 * ```javascript
		 * // Creates the folder structure in the system root.
		 * _os.path("/tmp/netuno").mkdirs()
		 * ```
		 *
		 * @param path - Relative path of the file or folder within the application.
		 * @returns Returns the manipulation object to the path.
		 */
		(path: string): File;
	}
	init: {
		/**
		 * Starts a new instance of the OS.
		 *
		 * @returns The new instance of the OS resource.
		 */
		(): OS;
	}
	initProcess: {
		(): ProcessLauncher;
	}
	isFile: {
		/**
		 * Checks whether the path is a **file**.
		 *
		 * @returns Whether or not it is a **file**.
		 */
		(path: string): boolean;
	}
	isFolder: {
		/**
		 * Checks whether the path is a **folder**.
		 *
		 * @returns Whether or not it is a **folder**.
		 */
		(path: string): boolean;
	}
	isLinux: {
		/**
		 * Checks whether the operating system is Linux.
		 *
		 * @returns Whether or not the operating system Linux.
		 */
		(): boolean;
	}
	isMac: {
		/**
		 * Checks whether the operating system is Mac OS X.
		 *
		 * @returns Whether or not the operating system Mac OS X.
		 */
		(): boolean;
	}
	isOS: {
		/**
		 * Checks the operating system based on the past name which can be Linux, Mac or Windows.
		 *
		 * @param osType - The type of operating system that can be Linux, Mac, or Windows.
		 * @returns Whether or not the operating system is indicated.
		 */
		(osType: string): boolean;
	}
	isWindows: {
		/**
		 * Checks whether the operating system is Windows.
		 *
		 * @returns Whether or not the operating system Windows.
		 */
		(): boolean;
	}
	name: {
		/**
		 * Gets the name of the operating system.
		 *
		 * @returns The name of the operating system.
		 */
		(): string;
	}
	path: {
		/**
		 * Provides the file manipulation object for the path in the system.
		 *
		 * @example
		 * ```javascript
		 * // Creates the folder structure in the system root.
		 * _os.path("/tmp/netuno").mkdirs()
		 * ```
		 *
		 * @param path - Relative path of the file or folder within the application.
		 * @returns Returns the manipulation object to the path.
		 */
		(path: string): File;
	}
}
declare const _os: OS;
export default _os;