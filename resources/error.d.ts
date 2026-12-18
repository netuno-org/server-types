import {java} from '../types';
import ErrorException from '../objects/ErrorException';
import Values from '../objects/Values';

/**
 * Error
 * 
 * Generating general application errors and categorizing the severity of the error with the types:
 * <ul>
 * <li>trace</li>
 * <li>debug</li>
 * <li>info</li>
 * <li>warn</li>
 * <li>error</li>
 * <li>fatal</li>
 * </ul>
*/
interface Error {
	create: {
		/**
		 * Creates an error with an description message
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): ErrorException;
	}
	createError: {
		/**
		 * Creates an error with an description message
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): java.lang.Error;
	}
	createException: {
		/**
		 * Creates a exception with an description message
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): java.lang.Exception;
	}
	createThrowable: {
		/**
		 * Creates a throwable with an description message
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): java.lang.Throwable;
	}
	data: {
		/**
		 * Creates a new class Values that results from the error. 
		 *
		 */
		(): Values;
		/**
		 * Creates a new class Values that results from the error.
		 *
		 * @param retorno - Values.
		 */
		(retorno: Values): Error;
	}
	debug: {
		/**
		 * Return an exception and print a message with the description of the exception and it's object
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message with the description of the debug and it's cause
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the debug message.
		 */
		(message: string, throwable: java.lang.Object): void;
		/**
		 * Print a message with the description of the debug
		 *
		 * @param message - Message that will be presented in the log.
		 * @param cause - Alternative throwable to include in the debug message.
		 */
		(message: string, cause: java.lang.Throwable): void;
	}
	error: {
		/**
		 * Print a message of error.
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): void;
		/**
		 * Print a message with the description of the error and it's cause
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the error message.
		 */
		(message: string, throwable: java.lang.Object): void;
		/**
		 * Print a message with the description of the error and it's object
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the error message.
		 */
		(message: string, throwable: java.lang.Throwable): void;
	}
	fatal: {
		/**
		 * Print a message of type **FATAL** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of type **FATAL** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative object to include in the log message.
		 */
		(message: string, throwable: java.lang.Object): void;
		/**
		 * Print a message of type **FATAL** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the log message.
		 */
		(message: string, throwable: java.lang.Throwable): void;
	}
	info: {
		/**
		 * Print a message with the description of the debug and it's object
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of information and a throable
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the information message.
		 */
		(message: string, throwable: java.lang.Object): void;
		/**
		 * Print a message of information
		 *
		 * @param message - Message that will be presented in the log.
		 * @param cause - Alternative throwable to include in the info message.
		 */
		(message: string, cause: java.lang.Throwable): void;
	}
	is: {
		/**
		 * Checks if an object is from type Error, Exception or Throwable.
		 *
		 * @param object - Object that will be checked.
		 * @returns Returns **true** if the object is of type Error, Exception or Throwable.
		 */
		(object: java.lang.Object): boolean;
	}
	isError: {
		/**
		 * Checks if an object is from type Error.
		 *
		 * @param object - Object that will be checked.
		 * @returns Returns **true** if the object is of type Error.
		 */
		(object: java.lang.Object): boolean;
	}
	isException: {
		/**
		 * Checks if an object is from type Exception.
		 *
		 * @param object - Object that will be checked.
		 * @returns Returns **true** if the object is of type Exception.
		 */
		(object: java.lang.Object): boolean;
	}
	isThrowable: {
		/**
		 * Checks if an object is from type Throwable.
		 *
		 * @param object - Object that will be checked.
		 * @returns Returns **true** if the object is of type Throwable.
		 */
		(object: java.lang.Object): boolean;
	}
	raise: {
		/**
		 * Throws an error according to the type of object passed (Error, Exception or Throwable).
		 *
		 * @param object - Error object.
		 */
		(object: java.lang.Object): void;
	}
	trace: {
		/**
		 * Returns an exception and a list of methods that caused them with an description mensagem.
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): void;
		/**
		 * Returns an object and a list of methods that caused them with an description mensagem.
		 *
		 * @param message - Message that will be presented in log.
		 * @param object - Alternative object to include in the error message.
		 */
		(message: string, object: java.lang.Object): void;
		/**
		 * Returns an throwable and a list of methods that caused them with an description mensagem.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the log message.
		 */
		(message: string, throwable: java.lang.Throwable): void;
	}
	warn: {
		/**
		 * Print a message of warning
		 *
		 * @param message - Message that will be presented in the log.
		 */
		(message: string): void;
		/**
		 * Print a message with the description of the warning and it's object
		 *
		 * @param message - Message that will be presented in log.
		 * @param object - Alternative object to include in the warning message.
		 */
		(message: string, object: java.lang.Object): void;
		/**
		 * Print a message with the description of the warning and it's throwable
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative throwable to include in the warning message.
		 */
		(message: string, throwable: java.lang.Throwable): void;
	}
}
declare const _error: Error;
export default _error;