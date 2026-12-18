import {java} from '../types';
import Values from './Values';

/**
 * WSMessage
 * 
 * Object containing the details of messages obtained through clients in WebSocket connections.
*/
interface WSMessage {
	content: {
		(): java.lang.Object;
	}
	data: {
		(): Values;
	}
	getContent: {
		(): java.lang.Object;
	}
	getData: {
		(): Values;
	}
	getJSON: {
		(): Values;
	}
	getService: {
		(): string;
	}
	getText: {
		(): string;
	}
	getType: {
		(): string;
	}
	isJSON: {
		(): boolean;
	}
	isText: {
		(): boolean;
	}
	json: {
		(): Values;
	}
	service: {
		(): string;
	}
	text: {
		(): string;
	}
	type: {
		(): string;
	}
	typeJSON: {
		(): boolean;
	}
	typeText: {
		(): boolean;
	}
}
export default WSMessage;