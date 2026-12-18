import {java} from '../types';

/**
 * Crypto
 * 
 * Data encryption algorithms.
*/
interface Crypto {
	aes256Decrypt: {
		/**
		 * Decrypts AES256-encoded content.
		 *
		 * @param key - Key used in encryption.
		 * @param content - Data content encrypted with AES256.
		 * @returns Decrypted original content.
		 */
		(key: string, content: string): string;
	}
	aes256Encrypt: {
		/**
		 * Encrypts data with AES256.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encrypted with AES256.
		 * @returns Data encrypted with AES256.
		 */
		(key: string, content: string): string;
	}
	bcryptCheck: {
		/**
		 * Checks if a String and a Salt Hash are the same.
		 *
		 * @example
		 * ```javascript
		 * _out.println(_crypto.bcryptCheck('text', _crypto.bcryptHash('text',_crypto.bcryptSalt(10))))
		 * ```
		 *
		 * @param plaintext - Text that will be verified.
		 * @param hashed - Encrypted content.
		 * @returns Verification result, returning true if string and hash are the same.
		 */
		(plaintext: string, hashed: string): boolean;
	}
	bcryptHash: {
		/**
		 * Hash the string and salt.
		 *
		 * @example
		 * ```javascript
		 * let hash = _crypto.bcryptHash('netuno',_crypto.bcryptSalt(10))
		 * ```
		 *
		 * @param password - Password or string that will be encrypted.
		 * @param salt - Encrypted content with bcryptSalt.
		 * @returns Result of String encryption.
		 */
		(password: string, salt: string): string;
	}
	bcryptSalt: {
		/**
		 * Encodes data with cryptHash.
		 *
		 * @returns Data of the content encrypted in cryptHash.
		 */
		(): string;
		/**
		 * Encodes data with bcryptSalt.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Data of the content encrypted in bcryptSalt.
		 */
		(content: int): string;
		/**
		 * Encodes data with bcryptSalt.
		 *
		 * @param content - Content to be encrypted.
		 * @param secureRandom - Random value generated with initSecure.
		 * @returns Data of the content encrypted in bcryptSalt.
		 */
		(content: int, secureRandom: java.security.SecureRandom): string;
	}
	cryptHash: {
		/**
		 * Encodes data with cryptHash.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Data of the content encrypted cryptHash.
		 */
		(content: byte[]): string;
		/**
		 * Encodes data with cryptHash.
		 *
		 * @param content - Content to be encrypted.
		 * @param salt - Salt Hash to be used in encryption.
		 * @returns Data of the content encrypted cryptHash.
		 */
		(content: byte[], salt: string): string;
		/**
		 * Encodes data with cryptHash.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Data of the content encrypted cryptHash.
		 */
		(content: string): string;
		/**
		 * Encodes data with cryptHash.
		 *
		 * @param content - Content to be encrypted.
		 * @param salt - Salt Hash to be used in encryption.
		 * @returns Data of the content encrypted cryptHash.
		 */
		(content: string, salt: string): string;
	}
	desDecode: {
		/**
		 * Encodes data with Desdecode (Des).
		 *
		 * @param content - Content to be encrypted.
		 * @param data - Data to be encrypted.
		 * @returns Binary data of the content encrypted in Desdecode (Des).
		 */
		(content: string, data: byte[]): string;
		/**
		 * Encodes data with Desdecode (Des).
		 *
		 * @param content - Content to be encrypted.
		 * @param data - Data to be encrypted.
		 * @param charset - Charset.
		 * @returns Binary data of the content encrypted in Desdecode (Des).
		 */
		(content: string, data: byte[], charset: string): string;
	}
	desDecodeBase64: {
		/**
		 * Encodes data with Desdecode (Des) e convertido em base 64.
		 *
		 * @param content - Content to be encrypted.
		 * @param data - Data to be encrypted.
		 * @param charset - Charset.
		 * @returns Binary data of the content encrypted in Desdecode (Des) and coverted in base 64.
		 */
		(content: string, data: string, charset: string): string;
	}
	desEncode: {
		/**
		 * Encodes data with desEncode and returns binary encryption.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in desEncode.
		 */
		(key: string, content: string): byte[];
		/**
		 * Encodes data with desEncode and returns binary encryption.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encrypted.
		 * @param charset - Charset.
		 * @returns Binary data of the content encrypted in desEncode.
		 */
		(key: string, content: string, charset: string): byte[];
	}
	desEncodeBase64: {
		/**
		 * Encodes data with desEncode and returns string encryption.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encrypted.
		 * @param charset - Charset.
		 * @returns String data of the content encrypted in desEncode.
		 */
		(key: string, content: string, charset: string): string;
	}
	hmac256: {
		/**
		 * It encodes the data with HMAC256, which serves to guarantee integrity and authenticity.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encoded with HMAC256.
		 * @returns Data encoded with HMAC256.
		 */
		(key: byte[], content: byte[]): byte[];
		/**
		 * It encodes the data with HMAC256, which serves to guarantee integrity and authenticity.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encoded with HMAC256.
		 * @returns Data encoded with HMAC256.
		 */
		(key: string, content: string): byte[];
	}
	hmac256Base64: {
		/**
		 * Encodes data with HMAC256 and converts to Base64, which serves to guarantee integrity and authenticity.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encoded with HMAC256.
		 * @returns Data encoded with HMAC256 and in Base64 format.
		 */
		(key: byte[], content: byte[]): string;
		/**
		 * Encodes data with HMAC256 and converts to Base64, which serves to guarantee integrity and authenticity.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encoded with HMAC256.
		 * @returns Data encoded with HMAC256 and in Base64 format.
		 */
		(key: string, content: string): string;
	}
	hmac256Hex: {
		/**
		 * Encodes data with HMAC256 and converts to hexadecimal, which serves to guarantee integrity and authenticity.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encoded with HMAC256.
		 * @returns Data encoded with HMAC256 and in hexadecimal format.
		 */
		(key: byte[], content: byte[]): string;
		/**
		 * Encodes data with HMAC256 and converts to hexadecimal, which serves to guarantee integrity and authenticity.
		 *
		 * @param key - Secret key for encryption.
		 * @param content - Content to be encoded with HMAC256.
		 * @returns Data encoded with HMAC256 and in hexadecimal format.
		 */
		(key: string, content: string): string;
	}
	md5: {
		/**
		 * Encodes data with MD5 and returns 128-bit encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Data of the content encrypted in MD5.
		 */
		(content: string): byte[];
	}
	md5Base64: {
		/**
		 * Encodes data with cryptHash.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Data of the content encrypted in cryptHash.
		 */
		(content: string): string;
	}
	md5Hex: {
		/**
		 * Encodes data with MD5 and converts the encryption to hexadecimal
		 *
		 * @param content - Content to be encrypted.
		 * @returns Data of the content encrypted in MD5 and converted in hexadecimal format.
		 */
		(content: string): string;
	}
	sha256: {
		/**
		 * Encodes data with SHA256 (SHA-2) and converts binary encryption to hexadecimal.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Content encrypted in SHA256 (SHA2) and converted to hexadecimal.
		 */
		(content: byte[]): string;
		/**
		 * Encodes data with SHA256 (SHA-2) and converts binary encryption to hexadecimal.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Content encrypted in SHA256 (SHA2) and converted to hexadecimal.
		 */
		(content: string): string;
	}
	sha256AsBytes: {
		/**
		 * Encodes data with SHA256 (SHA-2) and returns binary encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in SHA256 (SHA-2).
		 */
		(content: byte[]): byte[];
		/**
		 * Encodes data with SHA256 (SHA-2) and returns binary encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in SHA256 (SHA-2).
		 */
		(content: string): byte[];
	}
	sha384: {
		/**
		 * Encodes data with SHA384 (SHA-2) and converts binary encryption to hexadecimal.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Content encrypted in SHA384 (SHA2) and converted to hexadecimal.
		 */
		(content: byte[]): string;
		/**
		 * Encodes data with SHA384 (SHA-2) and converts binary encryption to hexadecimal.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Content encrypted in SHA384 (SHA2) and converted to hexadecimal.
		 */
		(content: string): string;
	}
	sha384AsBytes: {
		/**
		 * Encodes data with SHA384 (SHA-2) and returns binary encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in SHA384 (SHA-2).
		 */
		(content: byte[]): byte[];
		/**
		 * Encodes data with SHA384 (SHA-2) and returns binary encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in SHA384 (SHA-2).
		 */
		(content: string): byte[];
	}
	sha512: {
		/**
		 * Encodes data with SHA512 (SHA-2) and converts binary encryption to hexadecimal.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Content encrypted in SHA512 (SHA2) and converted to hexadecimal.
		 */
		(content: byte[]): string;
		/**
		 * Encodes data with SHA512 (SHA-2) and converts binary encryption to hexadecimal.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Content encrypted in SHA512 (SHA2) and converted to hexadecimal.
		 */
		(content: string): string;
	}
	sha512AsBytes: {
		/**
		 * Encodes data with SHA512 (SHA-2) and returns binary encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in SHA512 (SHA-2).
		 */
		(content: byte[]): byte[];
		/**
		 * Encodes data with SHA512 (SHA-512) and returns binary encryption.
		 *
		 * @param content - Content to be encrypted.
		 * @returns Binary data of the content encrypted in SHA512 (SHA-2).
		 */
		(content: string): byte[];
	}
}
declare const _crypto: Crypto;
export default _crypto;