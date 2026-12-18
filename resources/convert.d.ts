import {java} from '../types';
import File from '../objects/File';

/**
 * Convert
 * 
 * Application data type converter.
*/
interface Convert {
	arrayToList: {
		/**
		 * Converts an array of primitive types to a list (collection).
		 *
		 * @param array - Array that will be converted into a list (collection).
		 * @returns New list with all array elements.
		 */
		(array: java.lang.Object): java.util.List;
	}
	bytesFromText: {
		/**
		 * Converts a text to byte array.
		 *
		 * @param text - Text content.
		 * @returns Returns the byte array obtained from text.
		 */
		(text: string): byte[];
		/**
		 * Converts a text to byte array.
		 *
		 * @param text - Text content.
		 * @param charset - Character encoding code.
		 * @returns Returns the byte array obtained from text.
		 */
		(text: string, charset: string): byte[];
	}
	fromBase64: {
		/**
		 * Converts Base64 content to a decoded string.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns the decoded string that was in Base64.
		 */
		(content: byte[]): string;
		/**
		 * Converts Base64 content to a decoded string.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns the decoded string that was in Base64.
		 */
		(content: string): string;
	}
	fromBase64AsBytes: {
		/**
		 * Converts the Base64 content to the original decoded byte array.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns decoded bytes that were in Base64.
		 */
		(content: byte[]): byte[];
		/**
		 * Converts the Base64 content to the original decoded byte array.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns decoded bytes that were in Base64.
		 */
		(content: string): byte[];
	}
	fromHTML: {
		/**
		 * Transforms the encoding of special HTML characters to plain text.
		 *
		 * @example
		 * ```javascript
		 * // Will print: €s Ação
		 * _out.print(_convert.fromHTML("&euro;s A&ccedil;&atilde;o"))
		 * ```
		 *
		 * @param content - Content to be converted.
		 * @returns Text with encoding of special characters in HTML transformed to normal text.
		 */
		(content: string): string;
	}
	fromJSON: {
		/**
		 * Transforms the encoding of special characters from JSON to normal text.
		 *
		 * @example
		 * ```javascript
		 * // Will print: €s Ação
		 * _out.print(_convert.toJSON("\u20ACs A\u00E7\u00E3o"))
		 * ```
		 *
		 * @param content - Content to be converted.
		 * @returns Text with encoding of special characters in JSON transformed to normal text.
		 */
		(content: string): string;
	}
	safeFileName: {
		/**
		 * Filename that will be converted to ensure security.
		 *
		 * @param fileName - Filename that will be converted to ensure security.
		 * @returns Safe file name.
		 */
		(fileName: string): string;
	}
	safePath: {
		/**
		 * Ensures that it is safe to use as a path in the file system or URL, converts \ to /.
		 *
		 * @param path - The path will be converted to ensure safety.
		 * @returns Safe path.
		 */
		(path: string): string;
	}
	safeSystemPath: {
		/**
		 * Ensures that it is safe to use as a file path in the system, adapting the / or \ to the correct operating system format.
		 *
		 * @param path - The path system will be converted to ensure safety.
		 * @returns Safe system path.
		 */
		(path: string): string;
	}
	slug: {
		/**
		 * Converts the text to be safely injected into the URL, used to describe the page content in SEO.
		 *
		 * @param text - Content that will be converted.
		 * @returns Safe text to use in URLs.
		 */
		(text: string): string;
	}
	stripAccents: {
		/**
		 * Replace accents with the corresponding unaccented letter.
		 *
		 * @param text - Content that will be converted.
		 * @returns Text without accents.
		 */
		(text: string): string;
	}
	textFromBytes: {
		/**
		 * Converts a byte array to text.
		 *
		 * @param bytes - Byte array.
		 * @returns Returns the text obtained from the byte array.
		 */
		(bytes: byte[]): string;
		/**
		 * Converts a byte array to text.
		 *
		 * @param bytes - Byte array.
		 * @param charset - Character encoding code.
		 * @returns Returns the text obtained from the byte array.
		 */
		(bytes: byte[], charset: string): string;
	}
	toBase64: {
		/**
		 * Converts the content to a Base64 encoded string.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns the encoded string in Base64.
		 */
		(content: byte[]): string;
		/**
		 * Converts the content to a Base64 encoded string.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns the encoded string in Base64.
		 */
		(content: string): string;
	}
	toBase64AsBytes: {
		/**
		 * Converts the content to a Base64 encoded string.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns the encoded string in Base64.
		 */
		(content: byte[]): byte[];
		/**
		 * Convert the content into Base64 encoding.
		 *
		 * @param content - Content to be converted.
		 * @returns Returns Base64 encoded bytes.
		 */
		(content: string): byte[];
	}
	toByte: {
		/**
		 * Converts the received value to **byte**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toByte(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Returns the value received in **byte**.
		 */
		(value: int): byte;
		/**
		 * Converts the received value to **byte**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toByte(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Returns the value received in **byte**.
		 */
		(value: long): byte;
		/**
		 * Converts the received value to **byte**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toByte(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Returns the value received in **byte**.
		 */
		(value: short): byte;
	}
	toCharset: {
		/**
		 * Retrieves the object that represents a Java character encoding type.
		 *
		 * @param name - Name or code of the character encoding type.
		 * @returns Returns the object that represents a character encoding type.
		 */
		(name: string): java.nio.charset.Charset;
	}
	toDouble: {
		/**
		 * Converts the received value to **double**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toDouble(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **double**.
		 */
		(value: byte): double;
		/**
		 * Converts the received value to **double**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toDouble(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **double**.
		 */
		(value: float): double;
		/**
		 * Converts the received value to **double**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toDouble(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **double**.
		 */
		(value: int): double;
		/**
		 * Converts the received value to **double**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toDouble(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **double**.
		 */
		(value: long): double;
		/**
		 * Converts the received value to **double**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toDouble(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **double**.
		 */
		(value: short): double;
	}
	toError: {
		/**
		 * Converts the received object to an Error object.
		 *
		 * @example
		 * ```javascript
		 * const originalError = _error.createError("Serious failure.")
		 * const generic = _convert.toObject(originalError)
		 * const backAsError = _convert.toError(generic)
		 * if (_error.isError(backAsError)) {
		 *     _error.info("It is really a serious failure...")
		 * }
		 * ```
		 *
		 * @param object - Object to be converted.
		 * @returns Returns the object converted as Error.
		 */
		(object: java.lang.Object): java.lang.Error;
	}
	toException: {
		/**
		 * Converts the received object to an Exception object.
		 *
		 * @example
		 * ```javascript
		 * const originalException = _error.createException("Serious failure.")
		 * const generic = _convert.toObject(originalException)
		 * const backAsException = _convert.toException(generic)
		 * if (_error.isException(backAsException)) {
		 *     _error.info("It is really a serious failure...")
		 * }
		 * ```
		 *
		 * @param object - Object to be converted.
		 * @returns Returns the object converted as Exception.
		 */
		(object: java.lang.Object): java.lang.Exception;
	}
	toFile: {
		/**
		 * Starts a file object in memory with the contents of the received bytes.
		 *
		 * @param fileName - Name of the file.
		 * @param contentType - Type of content.
		 * @param bytes - Bytes that represent the file content.
		 * @returns Object of the started file that allows the manipulation of bytes as a file.
		 */
		(fileName: string, contentType: string, bytes: byte[]): File;
	}
	toFloat: {
		/**
		 * Converts the received value to **float**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toFloat(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **float**.
		 */
		(value: byte): float;
		/**
		 * Converts the received value to **float**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toFloat(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **float**.
		 */
		(value: double): float;
		/**
		 * Converts the received value to **float**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toFloat(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **float**.
		 */
		(value: int): float;
		/**
		 * Converts the received value to **float**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toFloat(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **float**.
		 */
		(value: long): float;
		/**
		 * Converts the received value to **float**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toFloat(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **float**.
		 */
		(value: short): float;
	}
	toHEX: {
		/**
		 * Convert bytes to **hexadecimal** with uppercase letters.
		 *
		 * @param bytes - Bytes to be converted.
		 * @returns Return bytes received in **hexadecimal** in capital letters.
		 */
		(bytes: byte[]): string;
	}
	toHTML: {
		/**
		 * Converts special characters in the text to ensure that they are valid in HTML.
		 *
		 * @example
		 * ```javascript
		 * // Will print: &euro;s A&ccedil;&atilde;o
		 * _out.print(_convert.toHTML("€s Ação"))
		 * ```
		 *
		 * @param content - Content to be converted.
		 * @returns Text formatted with encoding of special characters in HTML.
		 */
		(content: string): string;
	}
	toHex: {
		/**
		 * Convert bytes to **hexadecimal** with lowercase letters.
		 *
		 * @param bytes - Bytes to be converted.
		 * @returns Return bytes received in **hexadecimal** in lowercase.
		 */
		(bytes: byte[]): string;
	}
	toInt: {
		/**
		 * Converts the received value to **int**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toInt(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **int**.
		 */
		(value: byte): int;
		/**
		 * Converts the received value to **int**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toInt(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **int**.
		 */
		(value: double): int;
		/**
		 * Converts the received value to **int**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toInt(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **int**.
		 */
		(value: float): int;
		/**
		 * Converts the received value to **int**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toInt(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **int**.
		 */
		(value: long): int;
		/**
		 * Converts the received value to **int**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toInt(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **int**.
		 */
		(value: short): int;
	}
	toJSON: {
		/**
		 * Converts special characters in the text to ensure that they are valid in JSON.
		 *
		 * @example
		 * ```javascript
		 * // Will print: \u20ACs A\u00E7\u00E3o
		 * _out.print(_convert.toJSON("€s Ação"))
		 * ```
		 *
		 * @param content - Content to be converted.
		 * @returns Text formatted with encoding of special characters in JSON.
		 */
		(content: string): string;
	}
	toLong: {
		/**
		 * Converts the received value to **long**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toLong(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **long**.
		 */
		(value: byte): long;
		/**
		 * Converts the received value to **long**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toLong(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **long**.
		 */
		(value: double): long;
		/**
		 * Converts the received value to **long**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toLong(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **long**.
		 */
		(value: float): long;
		/**
		 * Converts the received value to **long**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toLong(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **long**.
		 */
		(value: int): long;
		/**
		 * Converts the received value to **long**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toLong(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Retorna o valor recebido em **long**.
		 */
		(value: short): long;
	}
	toObject: {
		/**
		 * Converts the received object to a generic object type.
		 *
		 * @example
		 * ```javascript
		 * const genericObject = _convert.toObject("Text...")
		 * 
		 * ```
		 *
		 * @param object - Object to be converted.
		 * @returns Returns as type of generic object.
		 */
		(object: java.lang.Object): java.lang.Object;
	}
	toShort: {
		/**
		 * Converts the received value to **short**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toShort(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Returns the value received in **short**.
		 */
		(value: byte): short;
		/**
		 * Converts the received value to **short**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toShort(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Returns the value received in **short**.
		 */
		(value: int): short;
		/**
		 * Converts the received value to **short**.
		 *
		 * @example
		 * ```javascript
		 * _convert.toShort(3456)
		 * ```
		 *
		 * @param value - Value to be converted.
		 * @returns Returns the value received in **short**.
		 */
		(value: long): short;
	}
	toThrowable: {
		/**
		 * Converts the received object into a Throwable type error.
		 *
		 * @example
		 * ```javascript
		 * const error = _error.createError("Serious failure.")
		 * const asThrowable = _convert.toThrowable(erro)
		 * _error.rise(asThrowable)
		 * ```
		 *
		 * @param object - Object to be converted.
		 * @returns Returns the Throwable type error.
		 */
		(object: java.lang.Object): java.lang.Throwable;
	}
	toUUID: {
		/**
		 * Inicia um objeto de UUID com o conteúdo recebido.
		 *
		 * @param value - String with content in the UUID format.
		 * @returns Object of the started UUID.
		 */
		(value: string): java.util.UUID;
	}
}
declare const _convert: Convert;
export default _convert;