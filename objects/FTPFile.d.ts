import {java} from '../types';

/**
 * FTPFile
 * 
 * Os dados referente a um ficheiro FTP.
*/
interface FTPFile {
	getGroup: {
		/**
		 * Returns the name of the group owning the file.
		 *
		 * @returns The name of the group owning the file.
		 */
		(): string;
	}
	getHardLinkCount: {
		/**
		 * Returns the number of hard links to this file.
		 *
		 * @returns The number of hard links to this file.
		 */
		(): int;
	}
	getLink: {
		/**
		 * If the FTPFile is a symbolic link, this method returns the name of the file being pointed to by the symbolic link. Otherwise it returns null.
		 *
		 * @returns The file pointed to by the symbolic link (null if the FTPFile is not a symbolic link).
		 */
		(): string;
	}
	getName: {
		/**
		 * Returns the name of the file.
		 *
		 * @returns The name of the file.
		 */
		(): string;
	}
	getRawListing: {
		/**
		 * Returns the original FTP server raw listing used to initialize the FTPFile.
		 *
		 * @returns The original FTP server raw listing used to initialize the FTPFile.
		 */
		(): string;
	}
	getSize: {
		/**
		 * Returns the file size in bytes.
		 *
		 * @returns The file size in bytes.
		 */
		(): long;
	}
	getTimestamp: {
		/**
		 * Returns the file timestamp. This usually the last modification time.
		 *
		 * @returns A Calendar instance representing the file timestamp.
		 */
		(): java.util.Calendar;
	}
	getTimestampInstant: {
		/**
		 * Returns the file timestamp. This usually the last modification time.
		 *
		 * @returns A Calendar instance representing the file timestamp.
		 */
		(): java.time.Instant;
	}
	getUser: {
		/**
		 * Returns the name of the user owning the file. Sometimes this will be a string representation of the user number.
		 *
		 * @returns The name of the user owning the file.
		 */
		(): string;
	}
	isDirectory: {
		/**
		 * Returns whether it is a directory.
		 *
		 * @returns Whether or not it is a directory.
		 */
		(): boolean;
	}
	isFile: {
		/**
		 * Returns whether it is a file.
		 *
		 * @returns Whether or not it is a file.
		 */
		(): boolean;
	}
	isGroupExecutable: {
		/**
		 * Returns whether a group has file execute permission or directory listing permission.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	isGroupReadable: {
		/**
		 * Returns whether a group has read permissions.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	isGroupWritable: {
		/**
		 * Returns whether a group has write permissions.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	isSymbolicLink: {
		/**
		 * Returns whether it is a symbolic link.
		 *
		 * @returns Whether or not it is a symbolic link.
		 */
		(): boolean;
	}
	isUnknown: {
		/**
		 * Returns whether it is a unknown type.
		 *
		 * @returns Whether or not it is a unknown type.
		 */
		(): boolean;
	}
	isUserExecutable: {
		/**
		 * Returns whether the user has file execute permission or directory listing permission.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	isUserReadable: {
		/**
		 * Returns whether the user has read permissions
		 *
		 * @returns Whether or not it has read permission.
		 */
		(): boolean;
	}
	isUserWritable: {
		/**
		 * Returns whether the user has write permissions
		 *
		 * @returns Whether or not it has write permission.
		 */
		(): boolean;
	}
	isValid: {
		/**
		 * Returns whether an entry is valid.
		 *
		 * @returns Whether an entry is valid or not.
		 */
		(): boolean;
	}
	isWorldExecutable: {
		/**
		 * Returns whether you have global file execute permission or directory listing permission.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	isWorldReadable: {
		/**
		 * Returns whether it has global read permission.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	isWorldWritable: {
		/**
		 * Returns whether it has global write permission.
		 *
		 * @returns Whether or not it has permission.
		 */
		(): boolean;
	}
	setGroup: {
		/**
		 * Defines the name of the group owning the file
		 *
		 * @param group - The name of the group owning the file.
		 * @returns The current FTPFile object.
		 */
		(group: string): FTPFile;
	}
	setGroupExecutable: {
		/**
		 * Defines file execute permission or directory listing permission for a group.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setGroupReadable: {
		/**
		 * Defines read permission for a group.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setGroupWritable: {
		/**
		 * Defines write permission for a group.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setHardLinkCount: {
		/**
		 * Defines the number of hard links to this file.
		 *
		 * @param links - The number of hard links to this file.
		 * @returns The current FTPFile object.
		 */
		(links: int): FTPFile;
	}
	setLink: {
		/**
		 * If the FTPFile is a symbolic link, use this method to defines the name of the file being pointed to by the symbolic link.
		 *
		 * @param link - The file pointed to by the symbolic link.
		 * @returns The current FTPFile object.
		 */
		(link: string): FTPFile;
	}
	setName: {
		/**
		 * Defines the name of the file.
		 *
		 * @param name - The name of the file.
		 * @returns The current FTPFile object.
		 */
		(name: string): FTPFile;
	}
	setRawListing: {
		/**
		 * Defines the original FTP server raw listing from which the FTPFile was created.
		 *
		 * @param rawListing - The raw FTP server listing.
		 * @returns The current FTPFile object.
		 */
		(rawListing: string): FTPFile;
	}
	setSize: {
		/**
		 * Defines the file size in bytes.
		 *
		 * @param size - The file size in bytes.
		 * @returns The current FTPFile object.
		 */
		(size: long): FTPFile;
	}
	setTimestamp: {
		/**
		 * Defines the file timestamp. This usually the last modification time. The parameter is not cloned, so do not alter its value after calling this method.
		 *
		 * @param date - A Calendar instance representing the file timestamp.
		 * @returns The current FTPFile object.
		 */
		(date: java.util.Calendar): FTPFile;
	}
	setUser: {
		/**
		 * Defines the name of the user owning the file. This may be a string representation of the user number.
		 *
		 * @param user - The name of the user owning the file.
		 * @returns The current FTPFile object.
		 */
		(user: string): FTPFile;
	}
	setUserExecutable: {
		/**
		 * Defines file execute permission or directory listing permission for a user.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setUserReadable: {
		/**
		 * Defines read permission for a user.
		 *
		 * @param access - Whether or not it has read permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setUserWritable: {
		/**
		 * Defines write permission for a user.
		 *
		 * @param access - Whether or not it has write permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setWorldExecutable: {
		/**
		 * Defines global file execution permission or directory listing permission.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setWorldReadable: {
		/**
		 * Defines global read permission.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	setWorldWritable: {
		/**
		 * Defines global write permission.
		 *
		 * @param access - Whether or not it has permission.
		 * @returns The current FTPFile object.
		 */
		(access: boolean): FTPFile;
	}
	toDirectory: {
		/**
		 * indicates that the current object is a directory.
		 *
		 * @returns The current FTPFile object.
		 */
		(): FTPFile;
	}
	toFile: {
		/**
		 * indicates that the current object is a file.
		 *
		 * @returns The current FTPFile object.
		 */
		(): FTPFile;
	}
	toFormattedString: {
		/**
		 * Returns a string representation of the FTPFile information.
		 *
		 * @returns String representation of FTPFile information.
		 */
		(): string;
		/**
		 * Returns a string representation of the FTPFile information.
		 *
		 * @param timezone - Time zone to use to display the date and time moment.
		 * @returns String representation of FTPFile information.
		 */
		(timezone: string): string;
	}
	toSymbolicLink: {
		/**
		 * indicates that the current object is a symbolic link.
		 *
		 * @returns The current FTPFile object.
		 */
		(): FTPFile;
	}
	toUnknown: {
		/**
		 * indicates that the current object is a unknown type.
		 *
		 * @returns The current FTPFile object.
		 */
		(): FTPFile;
	}
}
export default FTPFile;