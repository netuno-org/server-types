import {java} from '../types';

/**
 * Lang
 * 
 * Manages texts translated into different languages.
*/
interface Lang {
	code: {
		/**
		 * Returns all the locale.
		 *
		 */
		(): string;
	}
	get: {
		/**
		 * Searchs for a key.
		 *
		 * @param key - Key to be searched.
		 * @returns Returns the match key.
		 */
		(key: string): string;
		(key: string, formats: java.lang.Object[]): string;
	}
	getCode: {
		/**
		 * Returns all the locale.
		 *
		 */
		(): string;
	}
	getCountry: {
		(): string;
	}
	getLanguage: {
		(): string;
	}
	getLocale: {
		/**
		 * Returns the of the locale.
		 *
		 */
		(): java.util.Locale;
	}
	getName: {
		/**
		 * Returns the of the locale.
		 *
		 */
		(): string;
	}
	getOrDefault: {
		/**
		 * Sets the default locale key with a inserted text.
		 *
		 * @param key - Inserted key.
		 * @param text - Inserted text.
		 * @returns Returns the key and the text inserted.
		 */
		(key: string, text: string): string;
	}
	init: {
		/**
		 * Initiates the Lang resource.
		 *
		 * @returns Returns the default lang.
		 */
		(): Lang;
		/**
		 * Sets the default locale key with a inserted text.
		 *
		 * @param localeName - Inserted key.
		 * @returns Returns the key and the text inserted.
		 */
		(localeName: string): Lang;
		/**
		 * Sets the default locale key with a inserted text.
		 *
		 * @param localeName - Inserted key.
		 * @param asDefault - Sets if is default.
		 * @returns Returns the key and the text inserted.
		 */
		(localeName: string, asDefault: boolean): Lang;
	}
	locale: {
		/**
		 * Returns the of the locale.
		 *
		 */
		(): java.util.Locale;
	}
	name: {
		/**
		 * Returns the of the locale.
		 *
		 */
		(): string;
	}
}
declare const _lang: Lang;
export default _lang;