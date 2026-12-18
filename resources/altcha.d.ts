import {} from '../types';
import Values from '../objects/Values';

/**
 * Altcha
 * 
 * Support for [Altcha](https://altcha.org/), an open-source captcha that implements a security mechanism to prevent bots and ensure human interaction in the execution of services on the REST API.
 * 
 * Example of the complete configuration with default values:
 * ```json
 * "altcha": {
 *     "enabled": true,
 *     "algorithm": "PBKDF2/SHA-256",
 *     "secret": "BY_DEFAULT_THE_SECRET_IS_AUTOGENERATE",
 *     "keySecret": "BY_DEFAULT_THE_SECRET_KEY_IS_AUTOGENERATE",
 *     "cost": 10000,
 *     "counter": 10000,
 *     "expires": 3600, // a SECONDS
 *     "checkExpires": true
 * }
 * ```
 * 
 * @example
 * ```javascript
 * const altchaPayload = _req.getString("altcha");
 * if (_altcha.enabled() && !_altcha.verifySolution(altchaPayload)) {
 *     _header.status(409);
 *     _out.json(
 *         _val.map()
 *             .set("error", `invalid-altcha-payload`)
 *     );
 *     _exec.stop();
 * }
 * 
 * ```
*/
interface Altcha {
	algorithm: {
		/**
		 * The type of algorithm used in the cryptography.
		 *
		 * @returns The code that identifies the encryption algorithm.
		 */
		(): string;
		/**
		 * It defines the type of algorithm used in cryptography.
		 *
		 * @param algorithm - Code that identifies the encryption algorithm.
		 * @returns Current instance of the Altcha resource.
		 */
		(algorithm: string): Altcha;
	}
	challenge: {
		/**
		 * Generates the challenge settings for the frontend widget.
		 *
		 * @returns Configuration data for the widget to process the challenge result.
		 */
		(): Values;
	}
	checkExpires: {
		/**
		 * Obtains whether the expiration time should be checked or not.
		 *
		 * @returns Check the expiration time or not.
		 */
		(): boolean;
		/**
		 * Defines whether to check the expiration time or not.
		 *
		 * @param checkExpires - Whether it should check the expiration time or not.
		 * @returns Current instance of the Altcha resource.
		 */
		(checkExpires: boolean): Altcha;
	}
	cost: {
		/**
		 * Number of iterations required to arrive at the derived key prefix.
		 *
		 * @returns Brute force counting.
		 */
		(): long;
		/**
		 * Defines the number of iterations required to arrive at the derived key prefix.
		 *
		 * @param cost - The number of the brute force count.
		 * @returns Current instance of the Altcha resource.
		 */
		(cost: int): Altcha;
	}
	counter: {
		/**
		 * In deterministic mode, the key prefix is calculated from the counter.
		 *
		 * @returns Deterministic mode counter.
		 */
		(): long;
		/**
		 * Defines, in deterministic mode, the counter that is used to calculate the key prefix.
		 *
		 * @param counter - The counter value in deterministic mode.
		 * @returns Current instance of the Altcha resource.
		 */
		(counter: int): Altcha;
	}
	enabled: {
		/**
		 * Retrieves whether Altcha is enabled.
		 *
		 * @returns Whether it's active or not.
		 */
		(): boolean;
		/**
		 * Defines whether Altcha is enabled.
		 *
		 * @param enabled - Whether it should be activated or not.
		 * @returns Current instance of the Altcha resource.
		 */
		(enabled: boolean): Altcha;
	}
	expires: {
		/**
		 * Get the expiration time in seconds.
		 *
		 * @returns Expiration time in seconds.
		 */
		(): int;
		/**
		 * Set the expiration time in seconds.
		 *
		 * @param expires - The time limit in seconds for expiration.
		 * @returns Current instance of the Altcha resource.
		 */
		(expires: int): Altcha;
	}
	getAlgorithm: {
		/**
		 * The type of algorithm used in the cryptography.
		 *
		 * @returns The code that identifies the encryption algorithm.
		 */
		(): string;
	}
	getCost: {
		/**
		 * Number of iterations required to arrive at the derived key prefix.
		 *
		 * @returns Brute force counting.
		 */
		(): long;
	}
	getCounter: {
		/**
		 * In deterministic mode, the key prefix is calculated from the counter.
		 *
		 * @returns Deterministic mode counter.
		 */
		(): long;
	}
	getExpires: {
		/**
		 * Get the expiration time in seconds.
		 *
		 * @returns Expiration time in seconds.
		 */
		(): int;
	}
	getKeySecret: {
		/**
		 * Obtain the secret signing key being used in the encryption.
		 *
		 * @returns The secret signing key used in cryptography.
		 */
		(): string;
	}
	getSecret: {
		/**
		 * Obtain the secret code that is being used in the encryption.
		 *
		 * @returns The secret code used in cryptography.
		 */
		(): string;
	}
	isCheckExpires: {
		/**
		 * Obtains whether the expiration time should be checked or not.
		 *
		 * @returns Check the expiration time or not.
		 */
		(): boolean;
	}
	isEnabled: {
		/**
		 * Retrieves whether Altcha is enabled.
		 *
		 * @returns Whether it's active or not.
		 */
		(): boolean;
	}
	keySecret: {
		/**
		 * Obtain the secret signing key being used in the encryption.
		 *
		 * @returns The secret signing key used in cryptography.
		 */
		(): string;
		/**
		 * Define the secret signing key that will be used in the encryption.
		 *
		 * @param keySecret - The secret signing key that the cryptography should use.
		 * @returns Current instance of the Altcha resource.
		 */
		(keySecret: string): Altcha;
	}
	load: {
		/**
		 * Loads the configurations related to the Altcha resource in the application.
		 *
		 * @returns Current instance of the Altcha resource.
		 */
		(): Altcha;
	}
	secret: {
		/**
		 * Obtain the secret code that is being used in the encryption.
		 *
		 * @returns The secret code used in cryptography.
		 */
		(): string;
		/**
		 * Define the secret code that will be used in the encryption.
		 *
		 * @param secret - The secret code that cryptography should use.
		 * @returns Current instance of the Altcha resource.
		 */
		(secret: string): Altcha;
	}
	setAlgorithm: {
		/**
		 * It defines the type of algorithm used in cryptography.
		 *
		 * @param algorithm - Code that identifies the encryption algorithm.
		 * @returns Current instance of the Altcha resource.
		 */
		(algorithm: string): Altcha;
	}
	setCheckExpires: {
		/**
		 * Defines whether to check the expiration time or not.
		 *
		 * @param checkExpires - Whether it should check the expiration time or not.
		 * @returns Current instance of the Altcha resource.
		 */
		(checkExpires: boolean): Altcha;
	}
	setCost: {
		/**
		 * Defines the number of iterations required to arrive at the derived key prefix.
		 *
		 * @param cost - The number of the brute force count.
		 * @returns Current instance of the Altcha resource.
		 */
		(cost: int): Altcha;
	}
	setCounter: {
		/**
		 * Defines, in deterministic mode, the counter that is used to calculate the key prefix.
		 *
		 * @param counter - The counter value in deterministic mode.
		 * @returns Current instance of the Altcha resource.
		 */
		(counter: int): Altcha;
	}
	setEnabled: {
		/**
		 * Defines whether Altcha is enabled.
		 *
		 * @param enabled - Whether it should be activated or not.
		 * @returns Current instance of the Altcha resource.
		 */
		(enabled: boolean): Altcha;
	}
	setExpires: {
		/**
		 * Set the expiration time in seconds.
		 *
		 * @param expires - The time limit in seconds for expiration.
		 * @returns Current instance of the Altcha resource.
		 */
		(expires: int): Altcha;
	}
	setKeySecret: {
		/**
		 * Define the secret signing key that will be used in the encryption.
		 *
		 * @param keySecret - The secret signing key that the cryptography should use.
		 * @returns Current instance of the Altcha resource.
		 */
		(keySecret: string): Altcha;
	}
	setSecret: {
		/**
		 * Define the secret code that will be used in the encryption.
		 *
		 * @param secret - The secret code that cryptography should use.
		 * @returns Current instance of the Altcha resource.
		 */
		(secret: string): Altcha;
	}
	verifySolution: {
		/**
		 * Checks if the result of the challenge generated by the widget on the frontend is valid.
		 *
		 * @returns Whether the result of the challenge is valid or not.
		 */
		(payload: string): boolean;
	}
}
declare const _altcha: Altcha;
export default _altcha;