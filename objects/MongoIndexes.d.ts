import {java, org} from '../types';

interface MongoIndexes {
	ascending: {
		(fieldNames: string[]): org.bson.conversions.Bson;
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	compoundIndex: {
		(index: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		(indexes: any[]): org.bson.conversions.Bson;
	}
	descending: {
		(fieldNames: string[]): org.bson.conversions.Bson;
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
}
export default MongoIndexes;