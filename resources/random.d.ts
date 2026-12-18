import {java} from '../types';
import RandomString from '../objects/RandomString';

/**
 * Random
 * 
 * Generation of random data, such as keys, identifiers, passwords, etc.
*/
interface Random {
	init: {
		/**
		 * Generates the all Random class.
		 *
		 * @returns Returns a class.
		 */
		(): java.util.Random;
		/**
		 * Generates a random seed.
		 *
		 * @returns Returns a seed.
		 */
		(seed: long): java.util.Random;
	}
	initSecure: {
		(): java.security.SecureRandom;
		(seed: byte[]): java.security.SecureRandom;
	}
	initString: {
		/**
		 * Generates a random text of 24 caracteres.
		 *
		 * @returns Returns a 24 characters random string.
		 */
		(): RandomString;
		(length: int): RandomString;
		(length: int, withSymbols: boolean): RandomString;
		(length: int, chars: string): RandomString;
		(length: int, random: java.util.Random): RandomString;
		(length: int, random: java.util.Random, withSymbols: boolean): RandomString;
		(length: int, random: java.util.Random, chars: string): RandomString;
	}
}
declare const _random: Random;
export default _random;