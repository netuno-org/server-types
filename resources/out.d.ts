import {java} from '../types';
import InputStream from '../objects/InputStream';
import File from '../objects/File';
import OutputStream from '../objects/OutputStream';
import Values from '../objects/Values';
import _storage from './storage';

/**
 * Out
 * 
 * Response feature to HTTP requests.
*/
interface Out {
	close: {
		/**
		 * Closes the sending of HTTP response data.
		 *
		 */
		(): Out;
	}
	closed: {
		/**
		 * Checks whether the response to the HTTP request has already been closed.
		 *
		 * @returns The response to the HTTP request has been closed.
		 */
		(): boolean;
	}
	copy: {
		/**
		 * Copies all data from an InputStream to Proteu's standard output (OutputStream), starting from the beginning of the input stream.
		 * It is a straightforward utility method, ideal for complete transfers of binary content (such as files, images, etc.), without the need to manipulate positions or limits.
		 *
		 * @param in - Input stream from which data will be read and transferred to the output.
		 * @returns Returns the Out object itself
		 */
		(input: InputStream): Out;
		/**
		 * Copies data from an InputStream to the current output (Proteu OutputStream), optionally skipping the first bytes specified by skip.
		 * This method is a simplified version of the copy method with limited size, useful for transferring entire data streams, starting from a specific position.
		 *
		 * @param in - The input stream from which data will be read.
		 * @param skip - Number of bytes to skip before starting the copy. Use 0 to start from the beginning.
		 * @returns Returns the Out object itself
		 */
		(input: InputStream, skip: long): Out;
		/**
		 * Copies data from an InputStream to the current output (OutputStream associated with Out), with optional support for skipping bytes and limiting the total size copied.
		 * This method is useful for efficient transfers of binary streams, with precise control over the starting point and volume of data.
		 *
		 * @param in - The input stream from which the data will be read.
		 * @param skip - Number of bytes to skip before starting the copy (use 0 to skip none).
		 * @param size - Maximum number of bytes to copy (use -1 to copy to the end of the stream).
		 * @returns Returns the Out object itself
		 */
		(input: InputStream, skip: long, size: long): Out;
		/**
		 * Copies all content from a file to the response output (OutputStream).
		 * This method is a convenience that encapsulates the creation of an InputStream from a File, and delegates the copy operation to the copy(InputStream in) method.
		 *
		 * @param file - The file from which the data will be copied.
		 * @returns Returns the Out object itself
		 */
		(file: File): Out;
		/**
		 * Copies data from a file to the response output (OutputStream), skipping an initial number of bytes.
		 * This method is a convenience that abstracts the creation of an InputStream from a File and delegates the logic to the copy(InputStream in, long skip) method.
		 *
		 * @param file - The file from which the data will be copied.
		 * @param skip - Number of bytes to be skipped at the beginning of the file.
		 * @returns Returns the Out object itself
		 */
		(file: File, skip: long): Out;
		/**
		 * Copies a range of data from a file to the output (OutputStream) of the Proteu instance.
		 * This method is a convenience that encapsulates opening the InputStream of the file and delegates the operation to the copy(InputStream, long, long) method.
		 *
		 * @param file - The file from which the data will be copied.
		 * @param skip - Number of bytes to be skipped at the beginning of the file.
		 * @param size - Number of bytes to be copied after the skip. If size is negative (< 0), all remaining content will be copied.
		 * @returns Returns the Out object itself
		 */
		(file: File, skip: long, size: long): Out;
		/**
		 * Copies all content from a Storage resource to the current output, without skipping bytes at the beginning and without a size limit.
		 * This method is a simplified way of calling copy(Storage storage, long skip, long size) with the skip and size parameters set to -1, indicating that there is no initial skip and all content should be copied.
		 *
		 * @param storage - The storage resource representing the file to be copied.
		 * @returns Returns the Out object itself
		 */
		(storage: typeof _storage): Out;
		/**
		 * Copies data from a Storage resource to the current output, starting reading after skipping a specified number of bytes (skip).
		 * This method is a convenient way to call copy(Storage storage, long skip, long size) with size set to -1, i.e., no size limit — copying all remaining content after skip.
		 *
		 * @param storage - The storage resource representing the file to be copied.
		 * @param skip - Number of bytes to be skipped at the beginning of the file.
		 * @returns Returns the Out object itself
		 */
		(storage: typeof _storage, skip: long): Out;
		/**
		 * Copies the entire contents of a file to the response output (OutputStream).
		 * This method is a convenience that encapsulates the creation of an InputStream from a file and delegates the copy operation to the copy(InputStream in) method.
		 *
		 * @param storage - The storage resource representing the file to be copied.
		 * @param skip - Number of bytes to be skipped at the beginning of the file.
		 * @param size - Maximum number of bytes to copy after the skip
		 * @returns Returns the Out object itself
		 */
		(storage: typeof _storage, skip: long, size: long): Out;
	}
	flush: {
		/**
		 * Sends what is pending accumulated in the buffer.
		 *
		 */
		(): void;
	}
	getJSONHTMLEscape: {
		/**
		 * Returns the current state of HTML escape configuration in the JSON response.
		 * This method is equivalent to jsonHTMLEscape() and is present to maintain consistency with JavaBeans-based naming conventions (use of get as a prefix).
		 *
		 * @returns Returns true if HTML escaping is enabled, otherwise returns false.
		 */
		(): boolean;
	}
	getJSONIndentFactor: {
		/**
		 * Auxiliary method that returns the same value as jsonIdentFactor(), maintaining compatibility with JavaBeans-style naming conventions.
		 *
		 * @returns Returns the value of the JSON indentation factor.
		 */
		(): int;
	}
	getMirrors: {
		/**
		 * Gets the output replicas.
		 *
		 * @returns List of replicas.
		 */
		(): OutputStream[];
	}
	init: {
		/**
		 * Starts a new instance of output.
		 *
		 * @returns The new instance of the Output feature.
		 */
		(): Out;
	}
	isClosed: {
		/**
		 * Checks whether the response to the HTTP request has already been closed.
		 *
		 * @returns The response to the HTTP request has been closed.
		 */
		(): boolean;
	}
	isStarted: {
		/**
		 * Checks whether the response to the HTTP request has already started.
		 *
		 * @returns The HTTP request response has started and the header has already been sent.
		 */
		(): boolean;
	}
	json: {
		/**
		 * Sends a response in JSON format to the client. This method sets the appropriate headers to ensure that the response is not cached and that the content is treated as valid JSON.
		 *
		 * @param Values - Object of type Values that will be converted into text and sent as JSON.
		 * @returns Returns the Out object itself
		 */
		(Values: java.lang.Object): Out;
		/**
		 * Sends a response in JSON format to the client. This method sets the appropriate headers to ensure that the response is not cached and that the content is treated as valid JSON.
		 *
		 * @param String - Text in JSON format to be sent as a response.
		 * @returns Returns the Out object itself
		 */
		(String: string): Out;
		/**
		 * Generates a formatted JSON response from an array of objects. The content is automatically structured based on a list of objects of type Values.
		 *
		 * @param Values - Object of type Values that will be converted into text and sent as JSON.
		 * @returns Returns the Out object itself
		 */
		(Values: Values[]): Out;
		/**
		 * Generates a JSON response from a Map, using an instance of Values to structure the average content of the sample
		 *
		 * @param Values - The data contained in the Map will be automatically converted to JSON.
		 * @returns Returns the Out object itself
		 */
		(Values: java.util.Map): Out;
		/**
		 * Generates a formatted JSON response from an instance of the Values class.
		 *
		 * @param Values - Object containing the data that will be automatically converted to JSON.
		 * @returns Returns the Out object itself
		 */
		(Values: Values): Out;
	}
	jsonHTMLEscape: {
		/**
		 * Checks the current status of the HTML character escape configuration in the JSON response.
		 * This configuration determines whether special HTML characters (such as &lt;, &gt;, &amp;, &bsol;‘) will be converted to HTML entities when generating JSON output.
		 *
		 * @returns Returns true if HTML escaping is enabled, otherwise returns false.
		 */
		(): boolean;
		/**
		 * Defines whether special HTML characters should be escaped in the generated JSON response.
		 * When enabled (true), characters such as &lt; , &gt; , &amp; and &bsol; will be converted to their corresponding HTML entities ('&lt', '&gt', '&bsol', etc.), ensuring greater security when displaying JSON in HTML contexts.
		 *
		 * @param htmlEscape - true to escape HTML characters in JSON content. false to disable escaping.
		 * @returns Returns the Out object itself
		 */
		(htmlEscape: boolean): Out;
	}
	jsonIndentFactor: {
		/**
		 * The current value of the indentation factor used when generating the JSON response.
		 * This value controls the number of spaces used per indentation level in JSON.
		 *
		 * @returns Returns the value of the JSON indentation factor.
		 */
		(): int;
		/**
		 * Sets the indentation factor used when generating the JSON response.
		 * This value determines how many spaces will be used to indent each level of the JSON, making the output more readable for humans.
		 *
		 * @param int - Number of spaces used per indentation level.
		 * @returns Returns the Out object itself
		 */
		(int: int): Out;
	}
	mirrors: {
		/**
		 * Gets the output replicas.
		 *
		 * @returns List of replicas.
		 */
		(): OutputStream[];
	}
	output: {
		/**
		 * Provides the original output stream.
		 *
		 * @returns The original output stream..
		 */
		(): OutputStream;
	}
	print: {
		/**
		 * Sends the boolean result.
		 *
		 * @param bool - Boolean value that will be sent.
		 * @returns Current data output.
		 */
		(bool: boolean): Out;
		/**
		 * Sends the number.
		 *
		 * @param number - Number that will be sent.
		 * @returns Current data output.
		 */
		(number: byte): Out;
		/**
		 * Sends the character.
		 *
		 * @param character - Character that will be sent.
		 * @returns Current data output.
		 */
		(character: char): Out;
		/**
		 * Sends the boolean result.
		 *
		 * @param bool - Boolean value that will be sent.
		 * @returns Current data output.
		 */
		(bool: double): Out;
		/**
		 * Sends the boolean result.
		 *
		 * @param bool - Boolean value that will be sent.
		 * @returns Current data output.
		 */
		(bool: float): Out;
		/**
		 * Sends the boolean result.
		 *
		 * @param bool - Boolean value that will be sent.
		 * @returns Current data output.
		 */
		(bool: int): Out;
		/**
		 * Converts the object to text and sends it.
		 *
		 * @param obj - Object that will be converted to text and sent.
		 * @returns Current data output.
		 */
		(obj: java.lang.Object): Out;
		/**
		 * Sends the text content.
		 *
		 * @param text - Content that will be sent.
		 * @returns Current data output.
		 */
		(text: string): Out;
		(text: string, charset: string): Out;
		(text: string, charset: java.nio.charset.Charset): Out;
		/**
		 * Sends the boolean result.
		 *
		 * @param bool - Boolean value that will be sent.
		 * @returns Current data output.
		 */
		(bool: long): Out;
		/**
		 * Sends the boolean result.
		 *
		 * @param bool - Boolean value that will be sent.
		 * @returns Current data output.
		 */
		(bool: short): Out;
	}
	printAndClose: {
		(v: boolean): Out;
		(v: byte): Out;
		(v: char): Out;
		(v: double): Out;
		(v: float): Out;
		(v: int): Out;
		(text: java.lang.Object): Out;
		(text: string): Out;
		(text: string, charset: string): Out;
		(text: string, charset: java.nio.charset.Charset): Out;
		(v: long): Out;
		(v: short): Out;
	}
	printf: {
		(format: string, objects: java.lang.Object[]): Out;
		(format: string, charset: string, objects: java.lang.Object[]): Out;
		(format: string, charset: java.nio.charset.Charset, objects: java.lang.Object[]): Out;
	}
	println: {
		/**
		 * Sends a line break.
		 *
		 * @returns Current data output.
		 */
		(): Out;
		/**
		 * Sends the boolean result with a line break.
		 *
		 * @param bool - Boolean value that will be sent with the line break.
		 * @returns Current data output.
		 */
		(bool: boolean): Out;
		/**
		 * Sends the number with a line break.
		 *
		 * @param number - Number that will be sent with the line break.
		 * @returns Current data output.
		 */
		(number: byte): Out;
		/**
		 * Sends the character with a line break.
		 *
		 * @param character - Character that will be sent with the line break.
		 * @returns Current data output.
		 */
		(character: char): Out;
		/**
		 * Sends the boolean result with a line break.
		 *
		 * @param bool - Boolean value that will be sent with the line break.
		 * @returns Current data output.
		 */
		(bool: double): Out;
		/**
		 * Sends the boolean result with a line break.
		 *
		 * @param bool - Boolean value that will be sent with the line break.
		 * @returns Current data output.
		 */
		(bool: float): Out;
		/**
		 * Sends the boolean result with a line break.
		 *
		 * @param bool - Boolean value that will be sent with the line break.
		 * @returns Current data output.
		 */
		(bool: int): Out;
		/**
		 * Converts the object to text and sends it with a line break.
		 *
		 * @param obj - Object that will be converted to text and sent with the line break.
		 * @returns Current data output.
		 */
		(obj: java.lang.Object): Out;
		/**
		 * Sends the text content with a line break.
		 *
		 * @param text - Content that will be sent with the line break.
		 * @returns Current data output.
		 */
		(text: string): Out;
		(line: string, charset: string): Out;
		(line: string, charset: java.nio.charset.Charset): Out;
		/**
		 * Sends the boolean result with a line break.
		 *
		 * @param bool - Boolean value that will be sent with the line break.
		 * @returns Current data output.
		 */
		(bool: long): Out;
		/**
		 * Sends the boolean result with a line break.
		 *
		 * @param bool - Boolean value that will be sent with the line break.
		 * @returns Current data output.
		 */
		(bool: short): Out;
	}
	printlnAndClose: {
		(v: boolean): Out;
		(v: byte): Out;
		(v: char): Out;
		(v: double): Out;
		(v: float): Out;
		(v: int): Out;
		(line: java.lang.Object): Out;
		(line: string): Out;
		(line: string, charset: string): Out;
		(line: string, charset: java.nio.charset.Charset): Out;
		(v: long): Out;
		(v: short): Out;
	}
	setJSONHTMLEscape: {
		/**
		 * Defines whether the generated JSON content should escape special HTML characters (such as &lt;, &gt;, &amp;, etc.).
		 * This method is an alias or helper method that delegates directly to jsonHTMLEscape(boolean htmlEscape), maintaining consistency with the JavaBeans naming convention (use of set as a prefix).
		 *
		 * @param htmlEscape - true to enable HTML escaping in JSON strings; false to keep the original characters.
		 * @returns Returns the Out object itself
		 */
		(htmlEscape: boolean): Out;
	}
	setJSONIndentFactor: {
		/**
		 * Sets the indentation factor (spacing) used when generating pretty-printed JSON output.
		 * This method is a shortcut that internally delegates to jsonIdentFactor(int jsonIdentFactor), maintaining consistency with JavaBeans conventions (use of set as a prefix).
		 *
		 * @param jsonIdentFactor - An integer representing the number of spaces for each indentation level in formatted JSON.
		 *   Example:
		 *   0 or negative values → no indentation (compact JSON)
		 *   2 → each indentation level will have 2 spaces
		 *   4 → more readable indentation, with 4 spaces per level
		 * @returns Returns the Out object itself
		 */
		(jsonIdentFactor: int): Out;
	}
	start: {
		/**
		 * Starts the output, the HTTP header is sent.
		 *
		 */
		(): void;
	}
	started: {
		/**
		 * Checks whether the response to the HTTP request has already started.
		 *
		 * @returns The HTTP request response has started and the header has already been sent.
		 */
		(): boolean;
	}
	write: {
		/**
		 * Writes all bytes of an array directly to binary output.
		 * The method delegates writing to the output stream associated with Proteu, ensuring that all bytes are transferred in the order of the array. It also propagates writing to mirror streams, if present.
		 *
		 * @param bytes - Array of bytes to be written.
		 * @returns Returns the Out object itself
		 */
		(bytes: byte[]): Out;
		/**
		 * Writes a specific sequence of bytes from an array to binary output.
		 * This method allows you to write only a portion of the array, starting from a given index (off) and writing up to a defined length (len). The operation also propagates to mirror streams, if they exist.
		 *
		 * @param bytes - Array of bytes from which the data will be extracted.
		 * @param off - Initial position in the array.
		 * @param len - Initial position in the array.
		 * @returns Returns the Out object itself
		 */
		(bytes: byte[], off: int, len: int): Out;
		/**
		 * Writes a single byte to the body of the HTTP response.
		 * Internally, this method delegates the operation to the output stream managed by Proteu, which can perform status checks, start the stream if necessary, and replicate the output to additional streams (mirrors), as well as keeping track of the total number of bytes written.
		 * It is useful for manually constructing responses byte by byte or for custom write streams.
		 *
		 * @param int - The byte to be written, represented as an integer value (only the least significant 8 bits are used).
		 * @returns Returns the Out object itself
		 */
		(int: int): Out;
	}
	writeBoolean: {
		/**
		 * Writes a Boolean value to the binary output.
		 * The value true is represented as 1 (byte) and false as 0, and is written directly to the output stream.
		 *
		 * @param boolean - The value to be written to the binary output (true or false).
		 * @returns Returns the Out object itself
		 */
		(boolean: boolean): Out;
	}
	writeByte: {
		/**
		 * Writes a single byte to the HTTP response stream.
		 * This method is ideal for direct binary output, such as raw data or file contents. Internally, it delegates the call to writeByte(int b) of the Proteu instance's OutputStream, which manages the main output stream and its mirrors (if configured).
		 *
		 * @param int - The value to be written as a byte. Only the least significant 8 bits are considered (equivalent to b & 0xFF).
		 * @returns Returns the Out object itself
		 */
		(int: int): Out;
	}
	writeChar: {
		/**
		 * Writes a Unicode character (UTF-16) as two bytes in the binary output.
		 * The character is divided into two 8-bit parts: the most significant byte and the least significant byte. Both are written to the output in big-endian order (most significant bits first).
		 *
		 * @param char - Character to be written to the binary output.
		 * @returns Returns the Out object itself
		 */
		(char: char): Out;
	}
	writeDouble: {
		/**
		 * Writes a double value (64 bits, floating point) to the binary output.
		 * The number is converted to its 8-byte binary representation according to the IEEE 754 standard and written to the output stream in big-endian order.
		 *
		 * @param double - The floating point value that will be written to the binary output.
		 * @returns Returns the Out object itself
		 */
		(double: double): Out;
	}
	writeFloat: {
		/**
		 * Writes a floating point value (32 bits, floating point) to the binary output.
		 * The value is converted to its 4-byte binary representation according to the IEEE 754 standard and then written to the stream in big-endian order.
		 *
		 * @param float - The floating point number that will be written to the binary output.
		 * @returns Returns the Out object itself
		 */
		(float: float): Out;
	}
	writeInt: {
		/**
		 * Writes an integer value (32 bits) to the HTTP response stream as four bytes in big-endian order (from the most significant byte to the least significant byte).
		 * This method is useful for generating structured binary outputs, such as file headers, binary communication with clients, or custom protocols.
		 * Internally, each byte of the integer is extracted with bit shifts and sent individually to the main OutputStream and its mirrors, if any.
		 *
		 * @param int - The entire value to be written. It will be broken into four bytes and written sequentially to the stream.
		 * @returns Returns the Out object itself
		 */
		(int: int): Out;
	}
	writeLong: {
		/**
		 * Writes a long value (64 bits) to the binary output.
		 * The value is converted to a sequence of 8 bytes in big-endian format (most significant byte first), which ensures compatibility with most binary protocols and file formats.
		 *
		 * @param long - The numerical value that will be recorded in the binary output.
		 * @returns Returns the Out object itself
		 */
		(long: long): Out;
	}
	writeShort: {
		/**
		 * Writes a Boolean value (true or false) to the binary output.
		 * The value is converted to a byte: 1 for true and 0 for false, following the common binary pattern.
		 * This method is useful when you need to transmit data at the byte level, such as in binary files, network streams, or protocol buffers.
		 *
		 * @param boolean - The Boolean value that will be saved.
		 * @returns Returns the Out object itself
		 */
		(boolean: short): Out;
	}
}
declare const _out: Out;
export default _out;