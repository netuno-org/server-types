import {java} from '../types';
import MongoCollection from './MongoCollection';

/**
 * MongoDatabase
 * 
 * Allows you to interact with the database in MongoDB.
*/
interface MongoDatabase {
	collection: {
		/**
		 * Gets a MongoCollection by name.
		 *
		 * @param name - The name of the collection.
		 * @returns The MongoCollection wrapper.
		 */
		(name: string): MongoCollection;
	}
	collectionNames: {
		/**
		 * Lists all collection names in the database.
		 *
		 * @returns The list of collection names.
		 */
		(): java.lang.String[];
	}
	createCollection: {
		/**
		 * Creates a new collection with the given name.
		 *
		 * @param name - The name of the collection.
		 * @returns This MongoDatabase instance for chaining.
		 */
		(name: string): MongoDatabase;
	}
	getCollection: {
		/**
		 * Gets a MongoCollection by name.
		 *
		 * @param name - The name of the collection.
		 * @returns The MongoCollection wrapper.
		 */
		(name: string): MongoCollection;
	}
	ping: {
		/**
		 * Tests the connection to the database by running the ping command.
		 *
		 * @returns This MongoDatabase instance for chaining.
		 */
		(): MongoDatabase;
	}
}
export default MongoDatabase;