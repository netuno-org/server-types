import {java, org} from '../types';
import Values from './Values';
import File from './File';

/**
 * RemoteResponse
 * 
 * Object that contains the details of the response obtained through the remote connection, when using the Remote resource.
*/
interface RemoteResponse {
	bytes: {
		(): byte[];
	}
	content: {
		(): java.lang.Object;
	}
	contentType: {
		(): string;
	}
	dataSent: {
		/**
		 * Gets the data that was sent over the remote connection.
		 *
		 * @returns All data that was sent.
		 */
		(): Values;
		(dataSent: Values): org.netuno.psamata.net.Remote$Response;
	}
	error: {
		(): java.lang.Throwable;
	}
	file: {
		(): File;
	}
	formDataSent: {
		/**
		 * Gets the data that was sent over the remote connection.
		 *
		 * @returns All data that was sent.
		 */
		(): Values;
		(dataSent: Values): org.netuno.psamata.net.Remote$Response;
	}
	getBytes: {
		(): byte[];
	}
	getContent: {
		(): java.lang.Object;
	}
	getContentType: {
		(): string;
	}
	getDataSent: {
		/**
		 * Gets the data that was sent over the remote connection.
		 *
		 * @returns All data that was sent.
		 */
		(): Values;
	}
	getError: {
		(): java.lang.Throwable;
	}
	getFile: {
		(): File;
	}
	getFormDataSent: {
		/**
		 * Gets the data that was sent over the remote connection.
		 *
		 * @returns All data that was sent.
		 */
		(): Values;
	}
	getHeader: {
		(): Values;
	}
	getHost: {
		/**
		 * Get the host address.
		 *
		 * @returns The server name.
		 */
		(): string;
	}
	getJSON: {
		(): Values;
	}
	getMethod: {
		/**
		 * Gets the code of the HTTP method used for the remote connection.
		 *
		 * @returns HTTP method code that was submitted.
		 */
		(): string;
	}
	getQSSent: {
		/**
		 * Gets the parameters of the query string that was sent on the remote connection.
		 *
		 * @returns All query string parameters that were sent.
		 */
		(): Values;
	}
	getQueryStringSent: {
		/**
		 * Gets the parameters of the query string that was sent on the remote connection.
		 *
		 * @returns All query string parameters that were sent.
		 */
		(): Values;
	}
	getStatusCode: {
		(): int;
	}
	getTime: {
		(): long;
	}
	getURL: {
		(): string;
	}
	header: {
		(): Values;
	}
	host: {
		/**
		 * Get the host address.
		 *
		 * @returns The server name.
		 */
		(): string;
		(host: string): org.netuno.psamata.net.Remote$Response;
	}
	isForm: {
		(): boolean;
	}
	isJSON: {
		(): boolean;
	}
	isMultipartFormData: {
		(): boolean;
	}
	isOk: {
		(): boolean;
	}
	isText: {
		(): boolean;
	}
	json: {
		(): Values;
	}
	method: {
		/**
		 * Gets the code of the HTTP method used for the remote connection.
		 *
		 * @returns HTTP method code that was submitted.
		 */
		(): string;
		/**
		 * Defines the HTTP method code that was used for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @returns Remote connection submission response.
		 */
		(method: string): RemoteResponse;
	}
	ok: {
		(): boolean;
	}
	qsSent: {
		/**
		 * Gets the parameters of the query string that was sent on the remote connection.
		 *
		 * @returns All query string parameters that were sent.
		 */
		(): Values;
		(qsSent: Values): org.netuno.psamata.net.Remote$Response;
	}
	queryStringSent: {
		/**
		 * Gets the parameters of the query string that was sent on the remote connection.
		 *
		 * @returns All query string parameters that were sent.
		 */
		(): Values;
		(qs: Values): org.netuno.psamata.net.Remote$Response;
	}
	setBytes: {
		(bytes: byte[]): RemoteResponse;
	}
	setContent: {
		(content: java.lang.Object): RemoteResponse;
	}
	setDataSent: {
		(dataSent: Values): org.netuno.psamata.net.Remote$Response;
	}
	setError: {
		(error: java.lang.Throwable): RemoteResponse;
	}
	setFormDataSent: {
		(dataSent: Values): org.netuno.psamata.net.Remote$Response;
	}
	setHeader: {
		(header: Values): RemoteResponse;
	}
	setHost: {
		(host: string): org.netuno.psamata.net.Remote$Response;
	}
	setMethod: {
		/**
		 * Defines the HTTP method code that was used for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @returns Remote connection submission response.
		 */
		(method: string): RemoteResponse;
	}
	setQSSent: {
		(qsSent: Values): org.netuno.psamata.net.Remote$Response;
	}
	setQueryStringSent: {
		(qs: Values): org.netuno.psamata.net.Remote$Response;
	}
	setStatusCode: {
		(statusCode: int): RemoteResponse;
	}
	setTime: {
		(time: long): RemoteResponse;
	}
	setURL: {
		(url: string): org.netuno.psamata.net.Remote$Response;
	}
	statusCode: {
		(): int;
	}
	time: {
		(): long;
		(time: long): RemoteResponse;
	}
	url: {
		(): string;
	}
}
export default RemoteResponse;