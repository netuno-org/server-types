import {java, org} from '../types';

/**
 * MongoUpdates
 * 
 * Definition of the changes in **Bson** that are used in data changes in MongoDB collections.
*/
interface MongoUpdates {
	combine: {
		/**
		 * Combine a list of updates into a single update.
		 *
		 * @example
		 * ```javascript
		 * const setUpdate = _mongo.updates().set('quantity', 42);
		 * const renameUpdate = _mongo.updates().rename('other', 'more');
		 * 
		 * const combinedUpdates = _mongo.updates().combine(setUpdate, renameUpdate);
		 * 
		 * collection.findOneAndUpdate(
		 *   _mongo.filters().eq('name', 'Abc'),
		 *   combinedUpdates
		 * );
		 * 
		 * ```
		 *
		 * @param updates - The list of updates.
		 * @returns A combined update.
		 */
		(updates: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		/**
		 * Combine a list of updates into a single update.
		 *
		 * @param updates - The list of updates.
		 * @returns A combined update.
		 */
		(updates: any[]): org.bson.conversions.Bson;
	}
	push: {
		/**
		 * Adds a value to an array in a document.
		 *
		 * @example
		 * ```javascript
		 * _mongo.updates().push('tags', 'newTag');
		 * ```
		 *
		 * @param name - The array field name.
		 * @param o - The value to add.
		 * @returns The update in Bson format.
		 */
		(name: string, o: java.lang.Object): org.bson.conversions.Bson;
	}
	rename: {
		/**
		 * Renames a field in a document.
		 *
		 * @example
		 * ```javascript
		 * _mongo.updates().rename('oldName', 'newName');
		 * ```
		 *
		 * @param name - The current field name.
		 * @param newName - The new field name.
		 * @returns The update in Bson format.
		 */
		(name: string, newName: string): org.bson.conversions.Bson;
	}
	set: {
		/**
		 * Sets the value of a field in a document.
		 *
		 * @example
		 * ```javascript
		 * _mongo.updates().set('name', 'new value');
		 * ```
		 *
		 * @param name - The field name.
		 * @param o - The value to set.
		 * @returns The update in Bson format.
		 */
		(name: string, o: java.lang.Object): org.bson.conversions.Bson;
	}
	unset: {
		/**
		 * Removes the value of a field in a document.
		 *
		 * @example
		 * ```javascript
		 * _mongo.updates().unset('name');
		 * ```
		 *
		 * @param name - The field name.
		 * @returns The update in Bson format.
		 */
		(name: string): org.bson.conversions.Bson;
	}
}
export default MongoUpdates;