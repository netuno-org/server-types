import {java, org} from '../types';

interface MongoSorts {
	ascending: {
		(fieldNames: string[]): org.bson.conversions.Bson;
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	descending: {
		(fieldNames: string[]): org.bson.conversions.Bson;
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	orderBy: {
		(sorts: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		(sorts: any[]): org.bson.conversions.Bson;
	}
}
export default MongoSorts;