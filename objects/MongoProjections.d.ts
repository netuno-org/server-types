import {java, org} from '../types';

/**
 * MongoProjections
 * 
 * Definition of the projections in **Bson** that are used in MongoDB collection queries to select specific fields.
*/
interface MongoProjections {
	computed: {
		/**
		 * Creates a projection that adds a computed field to the result.
		 *
		 * @example
		 * ```javascript
		 * _mongo.projections().computed('fullName', expression);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The computed field expression.
		 * @returns The projection.
		 */
		(fieldName: string, expression: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	elemMatch: {
		/**
		 * Creates a projection that includes for the given field only the first element of an array that matches the query filter.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find(_mongo.filters().gt('array', 7)).projection(_mongo.projections().elemMatch('array')).all();
		 * ```
		 *
		 * @param fieldName - The field name whose value is the array.
		 * @returns The projection.
		 */
		(fieldName: string): org.bson.conversions.Bson;
		/**
		 * Creates a projection that includes for the given field only the first element of the array value of that field that matches the given query filter.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(
		 *   _mongo.projections().elemMatch(
		 *     "orders",
		 *     _mongo.filters().eq("status", "pending")
		 *   )
		 * ).all();
		 * 
		 * ```
		 *
		 * @param fieldName - The field name.
		 * @param filter - The filter to apply.
		 * @returns The projection.
		 */
		(fieldName: string, filter: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	exclude: {
		/**
		 * Creates a projection that excludes all of the given fields.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(_mongo.projections().exclude('internalField')).all();
		 * ```
		 *
		 * @param fieldNames - The field names.
		 * @returns The projection.
		 */
		(fieldNames: string[]): org.bson.conversions.Bson;
		/**
		 * Creates a projection that excludes all fields from a list.
		 *
		 * @param fieldNames - The list of field names.
		 * @returns The projection.
		 */
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	excludeId: {
		/**
		 * Creates a projection that excludes the _id field.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(_mongo.projections().excludeId()).all();
		 * ```
		 *
		 * @returns The projection.
		 */
		(): org.bson.conversions.Bson;
	}
	fields: {
		/**
		 * Creates a projection that combines the list of projections into a single one. If there are duplicate keys, the last one takes precedence.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection( _mongo.projections().fields(
		 *         _mongo.projections().include("name", "quantity"),
		 *         _mongo.projections().excludeId()
		 *         )
		 *     ).all();
		 * 
		 * 
		 * ```
		 *
		 * @param projections - The list of projections to combine.
		 * @returns The combined projection.
		 */
		(projections: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Creates a projection that combines the list of projections from a list.
		 *
		 * @param projections - The list of projections to combine.
		 * @returns The combined projection.
		 */
		(projections: any[]): org.bson.conversions.Bson;
	}
	include: {
		/**
		 * Creates a projection that includes all of the given fields.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(_mongo.projections().include('name', 'quantity')).all();
		 * ```
		 *
		 * @param fieldNames - The field names.
		 * @returns The projection.
		 */
		(fieldNames: string[]): org.bson.conversions.Bson;
		/**
		 * Creates a projection that includes all fields from a list.
		 *
		 * @param fieldNames - The list of field names.
		 * @returns The projection.
		 */
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	slice: {
		/**
		 * Creates a projection that returns only the first N elements of an array.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(_mongo.projections().slice('tags', 5)).all();
		 * ```
		 *
		 * @param fieldName - The field name whose value is the array.
		 * @param limit - The number of elements to return.
		 * @returns The projection.
		 */
		(fieldName: string, limit: int): org.bson.conversions.Bson;
		/**
		 * Creates a projection that skips N elements and returns the next M elements of an array.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(_mongo.projections().slice('tags', 2, 5)).all();
		 * ```
		 *
		 * @param fieldName - The field name whose value is the array.
		 * @param skip - The number of elements to skip.
		 * @param limit - The number of elements to return.
		 * @returns The projection.
		 */
		(fieldName: string, skip: int, limit: int): org.bson.conversions.Bson;
	}
}
export default MongoProjections;