import {java} from '../types';
import Values from '../objects/Values';
import DataSchema from '../objects/DataSchema';

/**
 * Val
 * 
 * Resource to interact with lists or maps with keys and values (dictionaries).
 * 
 * Allows the storage of data that can be represented as a list or as a data map (dictionary).
 * 
 * Once initialized as one of these structures, that is, as a list or as a map, it can no longer be used as another.
 * 
 * @example
 * ```javascript
 * const dataMap = _val.map()
 *     .set('id', 1)
 *     .set('name', 'Netuno')
 *     .set('site', 'www.netuno.org')
 *     .set('active', 'true')
 * const idAsString = dataMap.getString('id')
 * const name = dataMap['name']
 * const site = dataMap['site']
 * const active = dataMap.getBoolean('active')
 * 
 * const dataList = _val.list()
 *     .add('Linha 1')
 *     .push('Linha 2')
 *     .add('Linha 3')
 * for (const line of dataList) {
 *     _log.info(line)
 * }
 * ```
*/
interface Val {
	cast: {
		/**
		 * Turns an object into values if possible.
		 *
		 * @param obj - Object to be converted.
		 * @returns The object converted to values.
		 */
		(obj: java.lang.Object): Values;
	}
	fromJSON: {
		/**
		 * Gets the values of a string with an array or object in JSON.
		 *
		 * @param text - JSON content.
		 * @returns The values object loaded with the structure and data obtained with the JSON string.
		 */
		(text: string): Values;
	}
	global: {
		/**
		 * Instance of type Values to store data that is only available during the execution of the HTTP request, it is useful to share data between scripts.
		 *
		 * @example
		 * ```javascript
		 * // Defines that client 10 is being processed:
		 * const global = _val.global()
		 * global.set('clienteId', 10)
		 * _out.json(global)
		 * ```
		 *
		 * @returns Data that is shared globally between the different scripts during the execution of the HTTP call.
		 */
		(): Values;
	}
	init: {
		/**
		 * Initializes values in a generic way, the first data to be assigned will define whether it will be list or map.
		 *
		 * @returns The new generic value object.
		 */
		(): Values;
		/**
		 * Initializes values in a generic way, the first data to be assigned will define whether it will be list or map.
		 *
		 * @param obj - Object to load the newly created values object.
		 * @returns The new values object starts with the data from the passed object.
		 */
		(obj: Values | DataSchema | java.lang.Iterable): Values;
		/**
		 * Initializes values in a generic way, the first data to be assigned will define whether it will be list or map.
		 *
		 * @param obj - Object to load the newly created values object.
		 * @returns The new values object starts with the data from the passed object.
		 */
		(obj: java.lang.Object): Values;
		/**
		 * Initializes values in a generic way, the first data to be assigned will define whether it will be list or map.
		 *
		 * @param obj - Object to load the newly created values object.
		 * @returns The new values object starts with the data from the passed object.
		 */
		(obj: java.util.Map): Values;
	}
	is: {
		/**
		 * Checks whether the object is of the value type.
		 *
		 * @param obj - Object to be validated if it is of the value type.
		 * @returns Result of checking whether it is of type values or not.
		 */
		(obj: java.lang.Object): boolean;
	}
	list: {
		/**
		 * Starts a new object of values but of type list.
		 *
		 * @returns The new values object started as list.
		 */
		(): Values;
		/**
		 * Transforms an object from values to a normal list.
		 *
		 * @param values - Value object in list mode.
		 * @returns A new normal list of items from the received value object.
		 */
		(values: java.lang.Object): java.util.List;
		/**
		 * Transforms an object from values to a normal list.
		 *
		 * @param values - Value object in list mode.
		 * @returns A new normal list of items from the received value object.
		 */
		(values: Values): java.util.List;
	}
	map: {
		/**
		 * Starts a new object of values but of type map.
		 *
		 * @returns The new values object started as map.
		 */
		(): Values;
		/**
		 * Transforms an object from values to a normal map.
		 *
		 * @param values - Value object in map mode.
		 * @returns A new normal map with the data from the received values object.
		 */
		(values: java.lang.Object): java.util.Map;
		/**
		 * Transforms an object from values to a normal map.
		 *
		 * @param values - Value object in map mode.
		 * @returns A new normal map with the data from the received values object.
		 */
		(values: Values): java.util.Map;
	}
	persistent: {
		/**
		 * Values type instance to store data that persists in memory, that is, the data stored here are available for all HTTP requests.
		 *
		 * @example
		 * ```javascript
		 * // Count kept in memory that increases with each refresh:
		 * const persistent = _val.persistent()
		 * persistent.set('counter', persistent.getInt('counter') + 1)
		 * _out.json(persistent)
		 * ```
		 *
		 * @returns Data that is kept in memory and is available for all requests.
		 */
		(): Values;
	}
	toJSON: {
		/**
		 * Convert values to JSON.
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values[]): string;
		/**
		 * Convert values to JSON.
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @param htmlEscape - Turns on automatic HTML formatting of special characters that are in text values, useful for transforming accents.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values[], htmlEscape: boolean): string;
		/**
		 * Convert values to JSON.
		 *
		 * @example
		 * ```javascript
		 * const list = _val.list()
		 *     .add("Item 1")
		 *     .add("Item 2")
		 *     .add("Item 3")
		 * const listString = _val.toJSON(list)
		 * _out.println(`${listString}<br/>`)
		 * const map = _val.map()
		 *     .set("key1", "Value 1")
		 *     .set("key2", "Value 2")
		 * const mapString = _val.toJSON(map)
		 * _out.println(`${mapString}<br/>`)
		 * ```
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @param htmlEscape - Turns on automatic HTML formatting of special characters that are in text values, useful for transforming accents.
		 * @param indentFactor - Number of spaces that should be used in JSON indentation.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values[], htmlEscape: boolean, indentFactor: int): string;
		/**
		 * Convert values to JSON.
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @param indentFactor - Number of spaces that should be used in JSON indentation.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values[], indentFactor: int): string;
		/**
		 * Convert values to JSON.
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values): string;
		/**
		 * Convert values to JSON.
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @param htmlEscape - Turns on automatic HTML formatting of special characters that are in text values, useful for transforming accents.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values, htmlEscape: boolean): string;
		/**
		 * Convert values to JSON.
		 *
		 * @example
		 * ```javascript
		 * const list = _val.list()
		 *     .add("Item 1")
		 *     .add("Item 2")
		 *     .add("Item 3")
		 * const listString = _val.toJSON(list)
		 * _out.println(`${listString}<br/>`)
		 * const map = _val.map()
		 *     .set("key1", "Value 1")
		 *     .set("key2", "Value 2")
		 * const mapString = _val.toJSON(map)
		 * _out.println(`${mapString}<br/>`)
		 * ```
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @param htmlEscape - Turns on automatic HTML formatting of special characters that are in text values, useful for transforming accents.
		 * @param indentFactor - Number of spaces that should be used in JSON indentation.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values, htmlEscape: boolean, indentFactor: int): string;
		/**
		 * Convert values to JSON.
		 *
		 * @param values - Values object to be transformed into JSON format.
		 * @param indentFactor - Number of spaces that should be used in JSON indentation.
		 * @returns String JSON with the structure and data of the values object.
		 */
		(values: Values, indentFactor: int): string;
	}
	toList: {
		/**
		 * Transforms an object from values to a normal list.
		 *
		 * @param values - Value object in list mode.
		 * @returns A new normal list of items from the received value object.
		 */
		(values: java.lang.Object): java.util.List;
		/**
		 * Transforms an object from values to a normal list.
		 *
		 * @param values - Value object in list mode.
		 * @returns A new normal list of items from the received value object.
		 */
		(values: Values): java.util.List;
	}
	toMap: {
		/**
		 * Transforms an object from values to a normal map.
		 *
		 * @param values - Value object in map mode.
		 * @returns A new normal map with the data from the received values object.
		 */
		(values: java.lang.Object): java.util.Map;
		/**
		 * Transforms an object from values to a normal map.
		 *
		 * @param values - Value object in map mode.
		 * @returns A new normal map with the data from the received values object.
		 */
		(values: Values): java.util.Map;
	}
}
declare const _val: Val;
export default _val;