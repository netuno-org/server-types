import {com, org} from '../types';
import MongoDatabase from '../objects/MongoDatabase';
import Values from '../objects/Values';
import MongoFilters from '../objects/MongoFilters';
import MongoUpdates from '../objects/MongoUpdates';

interface Mongo {
	close: {
		(): void;
	}
	countOptions: {
		(): com.mongodb.client.model.CountOptions;
	}
	database: {
		(name: string): MongoDatabase;
	}
	deleteOptions: {
		(): com.mongodb.client.model.DeleteOptions;
	}
	docToVal: {
		(doc: org.bson.Document): Values;
	}
	document: {
		(): org.bson.Document;
	}
	dropCollectionOptions: {
		(): com.mongodb.client.model.DropCollectionOptions;
	}
	estimatedDocumentCountOptions: {
		(): com.mongodb.client.model.EstimatedDocumentCountOptions;
	}
	filters: {
		(): MongoFilters;
	}
	findOneAndDeleteOptions: {
		(): com.mongodb.client.model.FindOneAndDeleteOptions;
	}
	findOneAndReplaceOptions: {
		(): com.mongodb.client.model.FindOneAndReplaceOptions;
	}
	findOneAndUpdateOptions: {
		(): com.mongodb.client.model.FindOneAndUpdateOptions;
	}
	indexes: {
		(): org.netuno.tritao.resource.mongo.MongoIndexes;
	}
	init: {
		(): Mongo;
		(configKeyOrUrl: string): Mongo;
	}
	insertManyOptions: {
		(): com.mongodb.client.model.InsertManyOptions;
	}
	insertOneOptions: {
		(): com.mongodb.client.model.InsertOneOptions;
	}
	replaceOptions: {
		(): com.mongodb.client.model.ReplaceOptions;
	}
	textSearchOptions: {
		(): com.mongodb.client.model.TextSearchOptions;
	}
	updateOptions: {
		(): com.mongodb.client.model.UpdateOptions;
	}
	updates: {
		(): MongoUpdates;
	}
	valToDoc: {
		(values: Values): org.bson.Document;
	}
}
declare const _mongo: Mongo;
export default _mongo;