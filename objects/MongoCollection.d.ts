import {com, java, org} from '../types';
import MongoAggregateIterable from './MongoAggregateIterable';
import MongoFindIterable from './MongoFindIterable';
import Values from './Values';

interface MongoCollection {
	aggregate: {
		(pipeline: org.bson.conversions.Bson[]): MongoAggregateIterable;
		(pipeline: any[]): MongoAggregateIterable;
	}
	countDocuments: {
		(): long;
		(filter: org.bson.conversions.Bson): long;
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.CountOptions): long;
	}
	createIndex: {
		(keys: org.bson.conversions.Bson): string;
	}
	deleteMany: {
		(filter: org.bson.conversions.Bson): void;
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.DeleteOptions): void;
	}
	deleteOne: {
		(filter: org.bson.conversions.Bson): void;
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.DeleteOptions): void;
	}
	drop: {
		(): void;
		(options: com.mongodb.client.model.DropCollectionOptions): void;
	}
	estimatedDocumentCount: {
		(): long;
		(options: com.mongodb.client.model.EstimatedDocumentCountOptions): long;
	}
	find: {
		(): MongoFindIterable;
		(filter: org.bson.conversions.Bson): MongoFindIterable;
	}
	findOneAndDelete: {
		(filter: org.bson.conversions.Bson): Values;
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.FindOneAndDeleteOptions): Values;
	}
	findOneAndReplace: {
		(filter: org.bson.conversions.Bson, data: Values): Values;
		(filter: org.bson.conversions.Bson, data: Values, options: com.mongodb.client.model.FindOneAndReplaceOptions): Values;
	}
	findOneAndUpdate: {
		(filter: org.bson.conversions.Bson, update: any[]): Values;
		(filter: org.bson.conversions.Bson, update: any[], options: com.mongodb.client.model.FindOneAndUpdateOptions): Values;
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson): Values;
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson, options: com.mongodb.client.model.FindOneAndUpdateOptions): Values;
	}
	insertMany: {
		(data: Values): java.lang.String[];
		(data: Values, options: com.mongodb.client.model.InsertManyOptions): java.lang.String[];
	}
	insertOne: {
		(data: Values): string;
		(data: Values, options: com.mongodb.client.model.InsertOneOptions): string;
	}
	renameCollection: {
		(fullName: string): void;
		(databaseName: string, collectionName: string): void;
	}
	replaceOne: {
		(filter: org.bson.conversions.Bson, data: Values): long;
		(filter: org.bson.conversions.Bson, data: Values, options: com.mongodb.client.model.ReplaceOptions): long;
	}
	updateMany: {
		(filter: org.bson.conversions.Bson, update: any[]): long;
		(filter: org.bson.conversions.Bson, update: any[], options: com.mongodb.client.model.UpdateOptions): long;
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson): long;
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson, options: com.mongodb.client.model.UpdateOptions): long;
	}
	updateOne: {
		(filter: org.bson.conversions.Bson, update: any[]): long;
		(filter: org.bson.conversions.Bson, update: any[], options: com.mongodb.client.model.UpdateOptions): long;
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson): long;
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson, options: com.mongodb.client.model.UpdateOptions): long;
	}
}
export default MongoCollection;