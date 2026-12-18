import {com, java, org} from '../types';
import Values from './Values';
import DataSchema from './DataSchema';

/**
 * MongoFilters
 * 
 * Definition of the filters in **Bson** that are used in MongoDB collection operations.
*/
interface MongoFilters {
	all: {
		/**
		 * Creates a filter that matches all documents where the array field contains all the given values.
		 *
		 * @param fieldName - Document field name.
		 * @param values - Values that the array must contain.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, values: java.lang.Object[]): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the array field contains all the given values.
		 *
		 * @param fieldName - Document field name.
		 * @param values - Values that the array must contain.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, values: Values | DataSchema | java.lang.Iterable): org.bson.conversions.Bson;
	}
	and: {
		/**
		 * Creates a filter that matches all documents where all the given conditions are true (logical AND).
		 *
		 * @param filters - Filters to combine with logical AND.
		 * @returns Returns a filter in Bson format.
		 */
		(filters: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where all the given conditions are true (logical AND).
		 *
		 * @param filters - Filters to combine with logical AND.
		 * @returns Returns a filter in Bson format.
		 */
		(filters: Values | DataSchema | java.lang.Iterable): org.bson.conversions.Bson;
	}
	empty: {
		/**
		 * Creates an empty filter that matches all documents in the collection.
		 *
		 * @returns Returns a filter in Bson format.
		 */
		(): org.bson.conversions.Bson;
	}
	eq: {
		/**
		 * Creates a filter that matches all documents where the value equals the specified value.
		 *
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(value: java.lang.Object): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the value of the specified field equals the given value.
		 *
		 * @param fieldName - Document field name.
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, value: java.lang.Object): org.bson.conversions.Bson;
	}
	exists: {
		/**
		 * Creates a filter that matches all documents where the specified field exists.
		 *
		 * @param fieldName - Document field name.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the specified field exists or does not exist, according to the given flag.
		 *
		 * @param fieldName - Document field name.
		 * @param exists - True to check if the field exists, false to check if it does not exist.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, exists: boolean): org.bson.conversions.Bson;
	}
	gt: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field is greater than the given value.
		 *
		 * @param fieldName - Document field name.
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, value: java.lang.Object): org.bson.conversions.Bson;
	}
	gte: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field is greater than or equal to the given value.
		 *
		 * @param fieldName - Document field name.
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, value: java.lang.Object): org.bson.conversions.Bson;
	}
	in: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field matches any of the given values.
		 *
		 * @param fieldName - Document field name.
		 * @param values - Values to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, values: java.lang.Object[]): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the value of the specified field matches any of the given values in the iterable.
		 *
		 * @param fieldName - Document field name.
		 * @param values - Values to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, values: Values | DataSchema | java.lang.Iterable): org.bson.conversions.Bson;
	}
	lt: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field is less than the given value.
		 *
		 * @param fieldName - Document field name.
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, value: java.lang.Object): org.bson.conversions.Bson;
	}
	lte: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field is less than or equal to the given value.
		 *
		 * @param fieldName - Document field name.
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, value: java.lang.Object): org.bson.conversions.Bson;
	}
	mod: {
		/**
		 * Creates a filter that matches all documents where the value of a field divided by a divisor has the specified remainder (i.e. perform a modulo operation to select documents).
		 *
		 * @example
		 * ```javascript
		 * _mongo.filters().mod('quantity', 5, 2);
		 * ```
		 *
		 * @param fieldName - Document field name.
		 * @param divisor - The modulus of the operation.
		 * @param remainder - The remainder of the operation.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, divisor: long, remainder: long): org.bson.conversions.Bson;
	}
	ne: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field does not equal the given value.
		 *
		 * @param fieldName - Document field name.
		 * @param value - Value to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, value: java.lang.Object): org.bson.conversions.Bson;
	}
	nin: {
		/**
		 * Creates a filter that matches all documents where the value of the specified field does not match any of the given values.
		 *
		 * @param fieldName - Document field name.
		 * @param values - Values to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, values: java.lang.Object[]): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the value of the specified field does not match any of the given values in the iterable.
		 *
		 * @param fieldName - Document field name.
		 * @param values - Values to compare.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, values: Values | DataSchema | java.lang.Iterable): org.bson.conversions.Bson;
	}
	nor: {
		/**
		 * Creates a filter that matches all documents where none of the given conditions are true (logical NOR).
		 *
		 * @param filters - Filters to combine with logical NOR.
		 * @returns Returns a filter in Bson format.
		 */
		(filters: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where none of the given conditions are true (logical NOR).
		 *
		 * @param filters - Filters to combine with logical NOR.
		 * @returns Returns a filter in Bson format.
		 */
		(filters: Values | DataSchema | java.lang.Iterable): org.bson.conversions.Bson;
	}
	not: {
		/**
		 * Creates a filter that negates the given filter (logical NOT).
		 *
		 * @param filter - Filter to negate.
		 * @returns Returns a filter in Bson format.
		 */
		(filter: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	or: {
		/**
		 * Creates a filter that matches all documents where at least one of the given conditions is true (logical OR).
		 *
		 * @param filters - Filters to combine with logical OR.
		 * @returns Returns a filter in Bson format.
		 */
		(filters: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where at least one of the given conditions is true (logical OR).
		 *
		 * @param filters - Filters to combine with logical OR.
		 * @returns Returns a filter in Bson format.
		 */
		(filters: Values | DataSchema | java.lang.Iterable): org.bson.conversions.Bson;
	}
	regex: {
		/**
		 * Creates a filter that matches all documents where the value of the field matches the given regular expression pattern.
		 *
		 * @example
		 * ```javascript
		 * _mongo.filters().regex('fieldName', 'regex');
		 * ```
		 *
		 * @param fieldName - Document field name.
		 * @param pattern - Regular expression.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, pattern: string): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the value of the field matches the given regular expression pattern with the given options applied.
		 *
		 * @example
		 * ```javascript
		 * _mongo.filters().regex('fieldName', 'regex', 'i');
		 * ```
		 *
		 * @param fieldName - Document field name.
		 * @param pattern - Regular expression.
		 * @param options - Regex options.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, pattern: string, options: string): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the value of the specified field matches the given regular expression pattern.
		 *
		 * @param fieldName - Document field name.
		 * @param pattern - Regular expression pattern.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, pattern: java.util.regex.Pattern): org.bson.conversions.Bson;
	}
	size: {
		/**
		 * Creates a filter that matches all documents where the value of a field is an array of the specified size.
		 *
		 * @example
		 * ```javascript
		 * _mongo.filters().size('fieldName', '3');
		 * ```
		 *
		 * @param fieldName - Document field name.
		 * @param size - Size of the array.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, size: int): org.bson.conversions.Bson;
	}
	text: {
		/**
		 * Creates a filter that matches all documents for which the given text search expression matches.
		 *
		 * @param search - Text to search for.
		 * @returns Returns a filter in Bson format.
		 */
		(search: string): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents for which the given text search expression matches, with the specified text search options.
		 *
		 * @param search - Text to search for.
		 * @param textSearchOptions - Text search options.
		 * @returns Returns a filter in Bson format.
		 */
		(search: string, textSearchOptions: com.mongodb.client.model.TextSearchOptions): org.bson.conversions.Bson;
	}
	type: {
		/**
		 * Creates a filter that matches all documents where the specified field is of the type indicated by the string.
		 *
		 * @param fieldName - Document field name.
		 * @param type - Field type as string.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, type: string): org.bson.conversions.Bson;
		/**
		 * Creates a filter that matches all documents where the specified field is of the given BsonType.
		 *
		 * @param fieldName - Document field name.
		 * @param type - BsonType of the field.
		 * @returns Returns a filter in Bson format.
		 */
		(fieldName: string, type: org.bson.BsonType): org.bson.conversions.Bson;
	}
	where: {
		/**
		 * Creates a filter that matches all documents for which the given expression is true.
		 *
		 * @example
		 * ```javascript
		 * _mongo.filters().where('javascript-expression');
		 * ```
		 *
		 * @param javaScriptExpression - JavaScript expression.
		 * @returns Returns a filter in Bson format.
		 */
		(javaScriptExpression: string): org.bson.conversions.Bson;
	}
}
export default MongoFilters;