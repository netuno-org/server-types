import {org} from '../types';
import InputStream from '../objects/InputStream';
import File from '../objects/File';
import _storage from './storage';

/**
 * HTML
 * 
 * Enables greater ease in manipulating HTML code, uses [JSOUP](https://jsoup.org).
*/
interface HTML {
	clean: {
		(bodyHtml: string, baseUri: string, safelist: org.jsoup.safety.Safelist): string;
		(bodyHtml: string, baseUri: string, safelist: org.jsoup.safety.Safelist, outputSettings: org.jsoup.nodes.Document$OutputSettings): string;
		(bodyHtml: string, safelist: org.jsoup.safety.Safelist): string;
	}
	connect: {
		(url: string): org.jsoup.Connection;
	}
	documentOutputSettings: {
		(): org.jsoup.nodes.Document$OutputSettings;
	}
	isValid: {
		(bodyHtml: string, safelist: org.jsoup.safety.Safelist): boolean;
	}
	newSession: {
		(): org.jsoup.Connection;
	}
	parse: {
		/**
		 * It performs an interpretation of a content and returns it in HTML.
		 *
		 * @param input - Content of the HTML file to be processed.
		 * @param baseUri - Base Url to resolve relative links.
		 * @param charset - Character encoding type code.
		 * @returns File content processed in HTML.
		 */
		(input: InputStream, baseUri: string, charset: string): org.jsoup.nodes.Document;
		/**
		 * Through the HTML code it performs the interpretation and returns the object of manipulation.
		 *
		 * @param content - HTML content that will be processed.
		 * @returns Object of [JSOUP](https://jsoup.org) that allows interaction with the HTML code.
		 */
		(content: string): org.jsoup.nodes.Document;
		/**
		 * It performs an interpretation of the content of a file and returns it in HTML.
		 *
		 * @param file - File to be processed.
		 * @param baseUri - Base Url to resolve relative links.
		 * @param charset - Character encoding type code
		 * @returns File content in HTML.
		 */
		(file: File, baseUri: string, charset: string): org.jsoup.nodes.Document;
		/**
		 * It performs an interpretation of a content and returns it in HTML.
		 *
		 * @param storage - Path of the file in storage that will be processed.
		 * @param baseUri - Base Url to resolve relative links.
		 * @param charset - Character encoding type code.
		 * @returns File content processed in HTML.
		 */
		(storage: typeof _storage, baseUri: string, charset: string): org.jsoup.nodes.Document;
	}
	parseBodyFragment: {
		(bodyHtml: string): org.jsoup.nodes.Document;
		(bodyHtml: string, baseUri: string): org.jsoup.nodes.Document;
	}
	parseURL: {
		/**
		 * Get the HTML through a web address (URL), perform the interpretation and return the manipulation object.
		 *
		 * @param url - Object that will be converted to text and sent.
		 * @returns Object of [JSOUP](https://jsoup.org) that allows interaction with the HTML code.
		 */
		(url: string): org.jsoup.nodes.Document;
		(url: string, timeoutMillis: int): org.jsoup.nodes.Document;
	}
	safelist: {
		(): org.jsoup.safety.Safelist;
		(type: string): org.jsoup.safety.Safelist;
		(copy: org.jsoup.safety.Safelist): org.jsoup.safety.Safelist;
	}
	toW3CDom: {
		(doc: org.jsoup.nodes.Document): org.w3c.dom.Document;
	}
	w3cDom: {
		(): org.jsoup.helper.W3CDom;
	}
}
declare const _html: HTML;
export default _html;