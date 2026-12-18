import {java} from '../types';

/**
 * Log
 * 
 * Resource for obtaining application logs.
 * 
 * This resource uses Log4J to present the log type WARN, ERROR and FATAL.
 * 
 * To analyze log messages of type TRACE, DEBUG or INFO, you need to change the level of the logs in the settings to the desired level, for example, to start displaying the INFO messages, change the configuration in `logs/log.xml` where `level="warn"` just change the `warn` value to `info`, `debug` or `trace`.
*/
interface Logger {
	debug: {
		/**
		 * Print a message of type **DEBUG** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of type **DEBUG** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative object to include in the log message.
		 */
		(message: string, throwable: java.lang.Object): void;
	}
	error: {
		/**
		 * Print a message of type **ERROR** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of type **ERROR** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative object to include in the log message.
		 */
		(message: string, throwable: java.lang.Object): void;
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
	}
	info: {
		/**
		 * Print a message of type **INFORMATION** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of type **INFORMATION** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative object to include in the log message.
		 */
		(message: string, throwable: java.lang.Object): void;
	}
	print: {
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: char[]): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: boolean): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: char): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: double): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: float): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: int): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: java.lang.Object): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: string): void;
		/**
		 * Prints a direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: long): void;
	}
	println: {
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: char[]): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: boolean): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: char): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: double): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: float): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: int): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: java.lang.Object): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: string): void;
		/**
		 * Prints a line with the direct message without any context in the Netuno terminal.
		 *
		 * @param content - Content that will be displayed.
		 */
		(content: long): void;
	}
	trace: {
		/**
		 * Print a message of type **TRACE** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of type **TRACE** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative object to include in the log message.
		 */
		(message: string, throwable: java.lang.Object): void;
	}
	warn: {
		/**
		 * Print a message of type **WARNING** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 */
		(message: string): void;
		/**
		 * Print a message of type **WARNING** in the log file and in the terminal of Netuno.
		 *
		 * @param message - Message that will be presented in log.
		 * @param throwable - Alternative object to include in the log message.
		 */
		(message: string, throwable: java.lang.Object): void;
	}
}
declare const _log: Logger;
export default _log;