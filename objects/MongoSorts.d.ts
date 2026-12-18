import {java, org} from '../types';

/**
 * MongoSorts
 * 
 * Definition of the sorts in **Bson** that are used in MongoDB collection queries.
*/
interface MongoSorts {
	ascending: {
		/**
		 * Creates an ascending sort for the given fields.
		 *
		 * @example
		 * ```javascript
		 * collection.find().sort(_mongo.sorts().ascending('name')).all();
		 * ```
		 *
		 * @param fieldNames - The field names.
		 * @returns The sort.
		 */
		(fieldNames: string[]): org.bson.conversions.Bson;
		/**
		 * Creates an ascending sort from a list of field names.
		 *
		 * @param fieldNames - The list of field names.
		 * @returns The sort.
		 */
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	descending: {
		/**
		 * Creates a descending sort for the given fields.
		 *
		 * @example
		 * ```javascript
		 * collection.find().sort(_mongo.sorts().descending('date')).all();
		 * ```
		 *
		 * @param fieldNames - The field names.
		 * @returns The sort.
		 */
		(fieldNames: string[]): org.bson.conversions.Bson;
		/**
		 * Creates a descending sort from a list of field names.
		 *
		 * @param fieldNames - The list of field names.
		 * @returns The sort.
		 */
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	orderBy: {
		/**
		 * Combines multiple sorts into a single sort.
		 *
		 * @example
		 * ```javascript
		 * collection.find().sort(_mongo.sorts().orderBy(_mongo.sorts().ascending('name'), _mongo.sorts().descending('date'))).all();
		 * ```
		 *
		 * @param sorts - The sorts to combine.
		 * @returns The combined sort.
		 */
		(sorts: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Combines multiple sorts from a list.
		 *
		 * @param sorts - The list of sorts to combine.
		 * @returns The combined sort.
		 */
		(sorts: any[]): org.bson.conversions.Bson;
	}
}
export default MongoSorts;