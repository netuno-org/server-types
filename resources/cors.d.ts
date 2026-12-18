import {} from '../types';
import Values from '../objects/Values';

/**
 * CORS
 * 
 * Controls the Cross-Origin Resource Sharing (CORS).
 * 
 * Allows you to manage multiple origins and their headers.
*/
interface CORS {
	add: {
		/**
		 * Adds the settings for a new CORS definition.
		 *
		 * @param config - The new CORS configuration
		 * @returns Current CORS instance.
		 */
		(config: Values): CORS;
	}
	all: {
		/**
		 * Gets all CORS settings.
		 *
		 * @returns All CORS settings configured.
		 */
		(): Values;
	}
	getAll: {
		/**
		 * Gets all CORS settings.
		 *
		 * @returns All CORS settings configured.
		 */
		(): Values;
	}
	isOriginEnabled: {
		/**
		 * Checks if a origin has already been defined and is active.d.
		 *
		 * @param origin - Origin that comes in the HTTP header.
		 * @returns If the origin is enabled.
		 */
		(origin: string): boolean;
	}
	load: {
		/**
		 * Performs source verification and makes header definitions in the HTTP request response.
		 *
		 * @returns Current CORS instance.
		 */
		(): CORS;
	}
	removeOrigin: {
		/**
		 * Removes the origin in every configuration it exists.
		 *
		 * @param origin - Origin that comes in the HTTP header.
		 * @returns If the origin was successfully disabled.
		 */
		(origin: string): CORS;
	}
}
declare const _cors: CORS;
export default _cors;