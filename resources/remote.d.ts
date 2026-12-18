import {org} from '../types';
import RemoteResponse from '../objects/RemoteResponse';
import Values from '../objects/Values';

/**
 * Remote
 * 
 * Remote API invocation capability.
 * 
 * Remote facilitates this integration and makes it simple to integratewith external web services via REST, JSON, and SOAP.
*/
interface Remote {
	acceptJSON: {
		/**
		 * Defines that the content will be received in the application/json.
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	alwaysBodyData: {
		/**
		 * Forces data to go in the body of the HTTP header, even in the case of the <code>GET</code> method.
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	asBinary: {
		/**
		 * Defines that the content data received by the remote connection is in binary format, such as downloading files, images, zip, etc...
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	asForm: {
		/**
		 * Defines that the data content will be submitted in the application/x-www-form-urlencoded format.
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	asJSON: {
		/**
		 * Defines that the data content will be submitted in the application/json format.
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	asMultipartFormData: {
		/**
		 * Defines that the data content will be submitted in the multipart/form-data format.
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	asText: {
		/**
		 * Defines that the data content will be submitted in the text/plain format.
		 *
		 * @returns The current Remote instance.
		 */
		(): Remote;
	}
	delete: {
		/**
		 * Submit the request for remote connection using the DELETE method.
		 *
		 * @returns Submission response, with status, header, content, etc.
		 */
		(): RemoteResponse;
		/**
		 * With the assigned address it submits the request for remote connection using the DELETE method.
		 *
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the DELETE method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: java.util.Map): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the DELETE method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: Values): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the DELETE method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: java.util.Map): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the DELETE method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: Values): RemoteResponse;
	}
	get: {
		/**
		 * Submit the request for remote connection using the GET method.
		 *
		 * @returns Submission response, with status, header, content, etc.
		 */
		(): RemoteResponse;
		/**
		 * With the assigned address it submits the request for remote connection using the GET method.
		 *
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the GET method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: java.util.Map): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the GET method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: Values): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the GET method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: java.util.Map): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the GET method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: Values): RemoteResponse;
	}
	getAuthorization: {
		(): string;
	}
	getCharset: {
		(): string;
	}
	getConnectTimeout: {
		(): int;
	}
	getContentType: {
		(): string;
	}
	getData: {
		(): Values;
	}
	getDefaultSubmitData: {
		(): string;
	}
	getFormData: {
		(): Values;
	}
	getHeader: {
		(): Values;
	}
	getHostAddress: {
		/**
		 * Get the IP address of a host.
		 *
		 * @param host - Host name.
		 * @returns Host IP address.
		 */
		(host: string): org.netuno.psamata.net.Remote$Response;
	}
	getQS: {
		(): Values;
	}
	getQueryString: {
		(): Values;
	}
	getReadTimeout: {
		(): int;
	}
	getSOAPAction: {
		(): string;
	}
	getSOAPNS: {
		(): string;
	}
	getSOAPURL: {
		(): string;
	}
	getStatusCode: {
		(): int;
	}
	getURL: {
		(): string;
	}
	getURLPrefix: {
		(): string;
	}
	hostAddress: {
		/**
		 * Get the IP address of a host.
		 *
		 * @param host - Host name.
		 * @returns Host IP address.
		 */
		(host: string): org.netuno.psamata.net.Remote$Response;
	}
	init: {
		/**
		 * Starts a new Remote.
		 *
		 * @returns New Remote instance.
		 */
		(): Remote;
		/**
		 * Starts a new Remote based on the configuration key.
		 *
		 * @param configName - Name of the configuration that will be used.
		 * @returns New Remote instance.
		 */
		(configName: string): Remote;
		/**
		 * Starts a new Remote based on the configuration key.
		 *
		 * @param configName - Name of the configuration that will be used.
		 * @returns New Remote instance.
		 */
		(configName: Values): Remote;
	}
	isAlwaysDataBody: {
		(): boolean;
	}
	isBinary: {
		(): boolean;
	}
	isFollowRedirects: {
		(): boolean;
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
	isText: {
		(): boolean;
	}
	json: {
		/**
		 * Through the HTTP method and assigned address it submits as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string): RemoteResponse;
		/**
		 * Through the HTTP method, address and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: string): RemoteResponse;
		/**
		 * Through the HTTP method, address and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: java.util.Map): RemoteResponse;
		/**
		 * Through the HTTP method, address and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: Values): RemoteResponse;
	}
	patch: {
		/**
		 * Submit the request for remote connection using the PATCH method.
		 *
		 * @returns Submission response, with status, header, content, etc.
		 */
		(): RemoteResponse;
		/**
		 * With the assigned address it submits the request for remote connection using the PATCH method.
		 *
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the PATCH method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: java.util.Map): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the PATCH method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: Values): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the PATCH method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: java.util.Map): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the PATCH method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: Values): RemoteResponse;
	}
	ping: {
		/**
		 * Check whether the server name or IP is available.
		 *
		 * @param host - Server name or IP.
		 * @returns Indicates whether the address is available.
		 */
		(host: string): org.netuno.psamata.net.Remote$Response;
		/**
		 * Check whether the server name or IP is available.
		 *
		 * @param host - Server name or IP.
		 * @param timeout - Timeout to perform ping in milliseconds.
		 * @returns Indicates whether the address is available.
		 */
		(host: string, timeout: int): org.netuno.psamata.net.Remote$Response;
	}
	portListening: {
		/**
		 * Checks if the port is available for a server name or IP.
		 *
		 * @param host - Server name or IP.
		 * @param port - Port number.
		 * @returns Indicates whether the port is available.
		 */
		(host: string, port: int): org.netuno.psamata.net.Remote$Response;
	}
	post: {
		/**
		 * Submit the request for remote connection using the POST method.
		 *
		 * @returns Submission response, with status, header, content, etc.
		 */
		(): RemoteResponse;
		/**
		 * With the assigned address it submits the request for remote connection using the POST method.
		 *
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the POST method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: java.util.Map): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the POST method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: Values): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the POST method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: java.util.Map): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the POST method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: Values): RemoteResponse;
	}
	put: {
		/**
		 * Submit the request for remote connection using the PUT method.
		 *
		 * @returns Submission response, with status, header, content, etc.
		 */
		(): RemoteResponse;
		/**
		 * With the assigned address it submits the request for remote connection using the PUT method.
		 *
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the PUT method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: java.util.Map): RemoteResponse;
		/**
		 * With the assigned address and data map, submit the request for remote connection using the PUT method.
		 *
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(url: string, data: Values): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the PUT method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: java.util.Map): RemoteResponse;
		/**
		 * With the map of assigned data it submits the request for remote connection through the PUT method.
		 *
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(data: Values): RemoteResponse;
	}
	setAlwaysBodyData: {
		/**
		 * Forces data to go in the body of the HTTP header, even in the case of the <code>GET</code> method.
		 *
		 * @param alwaysDataBody - Defines whether the data should always go in the header body of the HTTP communication that will be sent over the remote connection.
		 * @returns The current Remote instance.
		 */
		(alwaysDataBody: boolean): Remote;
	}
	setAuthorization: {
		/**
		 * Defines the exact content of the authorization that will header the communication that will be sent on the remote connection.
		 *
		 * @param authorization - Content of the authorization to be submitted.
		 * @returns The current Remote instance.
		 */
		(authorization: string): Remote;
		/**
		 * Defines the content of the basic authorization with user and password that goes to the header of the communication that will be sent on the remote connection.
		 *
		 * @param username - Username of the authorization to be submitted.
		 * @param password - Password of the authorization to be submitted.
		 * @returns The current Remote instance.
		 */
		(username: string, password: string): Remote;
	}
	setBinary: {
		/**
		 * Defines that the content data received by the remote connection is in binary format, such as downloading files, images, zip, etc...
		 *
		 * @param binary - It will be downloading files.
		 * @returns The current Remote instance.
		 */
		(binary: boolean): Remote;
	}
	setCharset: {
		/**
		 * Defines the character encoding to be used for the remote connection.
		 *
		 * @param charset - Character encoding code.
		 * @returns The current Remote instance.
		 */
		(charset: string): Remote;
	}
	setConnectTimeout: {
		/**
		 * Sets the timeout to stabilize the remote connection.
		 *
		 * @param timeout - Timeout in milliseconds.
		 * @returns The current Remote instance.
		 */
		(timeout: int): Remote;
	}
	setContentType: {
		/**
		 * Defines the type of content to be used for the remote connection.
		 *
		 * @param contentType - Content type code.
		 * @returns The current Remote instance.
		 */
		(contentType: string): Remote;
	}
	setData: {
		/**
		 * Defines the parameterization of the data that will be sent as content of the remote connection, via POST or PUT.
		 *
		 * @param data - Parameter map with data to be submitted.
		 * @returns The current Remote instance.
		 */
		(data: Values): Remote;
	}
	setDefaultSubmitData: {
		/**
		 * Defines the default data if there is no other data defined to be sent over the remote connection.
		 *
		 * @param requestHeader - Standard data that will be submitted if there is no other data defined.
		 * @returns The current Remote instance.
		 */
		(requestHeader: string): Remote;
	}
	setFollowRedirects: {
		/**
		 * Defines whether to follow redirects on the remote connection.
		 *
		 * @param followRedirects - Whether or not to follow redirects
		 * @returns The current Remote instance.
		 */
		(followRedirects: boolean): Remote;
	}
	setFormData: {
		/**
		 * Defines the data to be submitted as form to the remote connection.
		 *
		 * @param formData - Data form to be submitted.
		 * @returns The current Remote instance.
		 */
		(formData: Values): Remote;
	}
	setHeader: {
		/**
		 * Defines the header of the request that is submitted on the remote connection.
		 *
		 * @param requestHeader - Header data of the request to be submitted.
		 * @returns The current Remote instance.
		 */
		(requestHeader: Values): Remote;
	}
	setQS: {
		/**
		 * Defines the parameterization of the query string data, that is, the parameters with data passed in the address of the remote connection.
		 *
		 * @param data - Parameter map with data to be passed in the URL.
		 * @returns The current Remote instance.
		 */
		(data: Values): Remote;
	}
	setQueryString: {
		/**
		 * Defines the parameterization of the query string data, that is, the parameters with data passed in the address of the remote connection.
		 *
		 * @param data - Parameter map with data to be passed in the URL.
		 * @returns The current Remote instance.
		 */
		(data: Values): Remote;
	}
	setReadTimeout: {
		/**
		 * Sets the time limit for reading data.
		 *
		 * @param timeout - Timeout in milliseconds.
		 * @returns The current Remote instance.
		 */
		(timeout: int): Remote;
	}
	setSOAPAction: {
		/**
		 * Defines the SOAP "action " (operation, method, etc.) of the remote connection.
		 *
		 * @param soapAction - SOAP action (operation or method) that will be invoked on submission.
		 * @returns The current Remote instance.
		 */
		(soapAction: string): Remote;
	}
	setSOAPNS: {
		/**
		 * Define the SOAP namespace on the remote connection.
		 *
		 * @param soapNS - SOAP namespace for submission.
		 * @returns The current Remote instance.
		 */
		(soapNS: string): Remote;
	}
	setSOAPURL: {
		/**
		 * Sets the SOAP address of the remote connection.
		 *
		 * @param soapURL - SOAP Address to be submitted.
		 * @returns The current Remote instance.
		 */
		(soapURL: string): Remote;
	}
	setURL: {
		/**
		 * Sets the address of the remote connection.
		 *
		 * @param url - Address to be submitted.
		 * @returns The current Remote instance.
		 */
		(url: string): Remote;
	}
	setURLPrefix: {
		/**
		 * Sets the prefix of the address of the remote connection.
		 *
		 * @param url - Address prefix to be submitted.
		 * @returns The current Remote instance.
		 */
		(url: string): Remote;
	}
	soap11: {
		(soapMethod: string): Values;
		(soapMethod: string, data: Values): Values;
	}
	soap12: {
		(soapMethod: string): Values;
		(soapMethod: string, data: Values): Values;
	}
	submit: {
		/**
		 * Through the HTTP method and assigned address it submits to the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string): RemoteResponse;
		/**
		 * Through the HTTP method, address and assigned data, submit for remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: string): RemoteResponse;
		/**
		 * Through the HTTP method, address, query string, content type and assigned data, it submits to the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param querystring - Data for the querystring.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, querystring: java.util.Map): RemoteResponse;
		/**
		 * Through the HTTP method, address, query string, content type and assigned data, it submits to the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param querystring - Data for the querystring.
		 * @param contentType - Content type code.
		 * @param data - Data to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, querystring: java.util.Map, contentType: string, data: string): RemoteResponse;
		/**
		 * Through the HTTP method, address, query string, content type and assigned data, it submits to the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param querystring - Data for the querystring.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, querystring: Values): RemoteResponse;
		/**
		 * Through the HTTP method, address, query string, content type and assigned data, it submits to the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param querystring - Data for the querystring.
		 * @param contentType - Content type code.
		 * @param data - Data to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, querystring: Values, contentType: string, data: string): RemoteResponse;
	}
	submitForm: {
		/**
		 * Through the HTTP method and assigned data map it submits the data as form for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: java.util.Map): RemoteResponse;
		/**
		 * Through the HTTP method and assigned data map it submits the data as form for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: Values): RemoteResponse;
		/**
		 * Through the HTTP method and assigned data map it submits the data as form for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, data: java.util.Map): RemoteResponse;
		/**
		 * Through the HTTP method and assigned data map it submits the data as form for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, data: Values): RemoteResponse;
	}
	submitJSON: {
		/**
		 * Through the HTTP method, address and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: java.util.Map): RemoteResponse;
		/**
		 * Through the HTTP method, address and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param url - Address to be submitted.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, url: string, data: Values): RemoteResponse;
		/**
		 * Through the HTTP method and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, data: java.util.Map): RemoteResponse;
		/**
		 * Through the HTTP method and assigned data map it submits the data as JSON for the remote connection.
		 *
		 * @param method - HTTP method code.
		 * @param data - Data map to be submitted.
		 * @returns Submission response, with status, header, content, etc.
		 */
		(method: string, data: Values): RemoteResponse;
	}
}
declare const _remote: Remote;
export default _remote;