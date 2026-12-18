import {} from '../types';

/**
 * UID
 * 
 * Generates universally unique identifiers (uuid/guid).
*/
interface UID {
	generate: {
		(): string;
	}
}
declare const _uid: UID;
export default _uid;