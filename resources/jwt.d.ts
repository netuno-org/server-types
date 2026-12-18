import {io, javax} from '../types';
import Values from '../objects/Values';

/**
 * JWT
 * 
 * Handling JSON Web Tokens.
*/
interface JWT {
	algorithmES: {
		/**
		 * Gets the type of algorithm for signing of type ECDSA.
		 *
		 * @param bits - Number of bits in the signature algorithm, it can be 256, 384 or 512.
		 * @returns Returns the signature algorithm type object.
		 */
		(bits: int): io.jsonwebtoken.security.SignatureAlgorithm;
	}
	algorithmHS: {
		/**
		 * Gets the type of algorithm for signing of type HMAC.
		 *
		 * @param bits - Number of bits in the signature algorithm, it can be 256, 384 or 512.
		 * @returns Returns the signature algorithm type object.
		 */
		(bits: int): io.jsonwebtoken.security.MacAlgorithm;
	}
	algorithmPS: {
		/**
		 * Gets the type of algorithm for signing of type RSASS and MGF1.
		 *
		 * @param bits - Number of bits in the signature algorithm, it can be 256, 384 or 512.
		 * @returns Returns the signature algorithm type object.
		 */
		(bits: int): io.jsonwebtoken.security.SignatureAlgorithm;
	}
	algorithmRS: {
		/**
		 * Gets the type of algorithm for signing of type RSASSA-PKCS1-v1_5.
		 *
		 * @param bits - Number of bits in the signature algorithm, it can be 256, 384 or 512.
		 * @returns Returns the signature algorithm type object.
		 */
		(bits: int): io.jsonwebtoken.security.SignatureAlgorithm;
	}
	data: {
		(token: string): Values;
	}
	decode: {
		/**
		 * Encodes the values of the header and body inserted.
		 *
		 * @param token - Acess code.
		 * @returns Returns the values decoded.
		 */
		(token: string): Values;
	}
	enabled: {
		/**
		 * Verify if the JWT is enable.
		 *
		 * @returns Returns if is enabled.
		 */
		(): boolean;
		(enabled: boolean): JWT;
	}
	encode: {
		/**
		 * Encodes the body value inserted.
		 *
		 * @param body - Body value.
		 * @returns Returns the value enconded.
		 */
		(body: Values): string;
		/**
		 * Encodes the values of the header and body inserted.
		 *
		 * @param header - Header value.
		 * @param body - Body value.
		 * @returns Returns the values encoded.
		 */
		(header: Values, body: Values): string;
	}
	getHMACKeyFromSecret: {
		(secret: string): javax.crypto.SecretKey;
	}
	getKey: {
		(): javax.crypto.SecretKey;
	}
	init: {
		(): JWT;
		(secret: string): JWT;
		(key: javax.crypto.SecretKey): JWT;
	}
	isEnabled: {
		/**
		 * Verify if the JWT is enable.
		 *
		 * @returns Returns if is enabled.
		 */
		(): boolean;
	}
	key: {
		(): javax.crypto.SecretKey;
		(key: javax.crypto.SecretKey): JWT;
	}
	setEnabled: {
		(enabled: boolean): JWT;
	}
	setHMACKeyFromSecret: {
		(secret: string): JWT;
	}
	setKey: {
		(key: javax.crypto.SecretKey): JWT;
	}
	token: {
		/**
		 * Generates a token through jwtBuilder.
		 *
		 * @param Values - Values for the jwtBuilder.
		 * @returns Returns the generation.
		 */
		(Values: Values): string;
	}
}
declare const _jwt: JWT;
export default _jwt;