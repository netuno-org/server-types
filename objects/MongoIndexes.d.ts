import {java, org} from '../types';

/**
 * MongoIndexes
 * 
 * Definition of the index keys in **Bson** that are used in MongoDB index operations.
*/
interface MongoIndexes {
	ascending: {
		/**
		 * Creates an ascending index specification for the given fields.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().ascending('quantity', 'price'));
		 * ```
		 *
		 * @param fieldNames - The field names.
		 * @returns The index specification.
		 */
		(fieldNames: string[]): org.bson.conversions.Bson;
		/**
		 * Creates an ascending index specification from a list of field names.
		 *
		 * @param fieldNames - The list of field names.
		 * @returns The index specification.
		 */
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	compoundIndex: {
		/**
		 * Create a compound index specifications. If any field names are repeated, the last one takes precedence.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().compoundIndex(
		 *   _mongo.indexes().descending('price'),
		 *   _mongo.indexes().ascending('quantity')
		 * ));
		 * 
		 * ```
		 *
		 * @param index - The index specifications.
		 * @returns The compound index specifications.
		 */
		(index: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Create a compound index specifications from a list.
		 *
		 * @param indexes - The list of index specifications.
		 * @returns The compound index specifications.
		 */
		(indexes: any[]): org.bson.conversions.Bson;
	}
	descending: {
		/**
		 * Creates a descending index specification for the given fields.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().descending('price'));
		 * ```
		 *
		 * @param fieldNames - The field names.
		 * @returns The index specification.
		 */
		(fieldNames: string[]): org.bson.conversions.Bson;
		/**
		 * Creates a descending index specification from a list of field names.
		 *
		 * @param fieldNames - The list of field names.
		 * @returns The index specification.
		 */
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
}
export default MongoIndexes;