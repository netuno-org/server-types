import {} from '../types';
import Values from './Values';

/**
 * DBSearchResult
 * 
 * Result of the research carried out on the database.
*/
interface DBSearchResult {
	getFullTotal: {
		(): long;
	}
	getLength: {
		(): long;
	}
	getOffset: {
		(): long;
	}
	getResults: {
		(): Values[];
	}
	getTotal: {
		(): long;
	}
	setFullTotal: {
		(fullTotal: long): DBSearchResult;
	}
	setLength: {
		(length: long): DBSearchResult;
	}
	setOffset: {
		(offset: long): DBSearchResult;
	}
	setResults: {
		(results: Values[]): DBSearchResult;
	}
	setTotal: {
		(total: long): DBSearchResult;
	}
}
export default DBSearchResult;