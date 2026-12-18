import {javax, org} from '../types';
import InputStream from '../objects/InputStream';
import File from '../objects/File';
import OutputStream from '../objects/OutputStream';
import _storage from './storage';

/**
 * XML
 * 
 * This feature uses Java's native engine for creating and interpreting _XML_, based on `javax.xml` and `org.w3c.dom`.
 * 
 * @example
 * ```javascript
 * // Create XML file
 * const xml = _xml.create();
 * const document = xml.builder().newDocument();
 * const root = document.createElement("root");
 * const item = document.createElement("item");
 * const attItemId = document.createAttribute("id");
 * attItemId.setValue("1");
 * item.setAttributeNode(attItemId);
 * item.appendChild(document.createTextNode("Text..."))
 * root.appendChild(item);
 * document.appendChild(root);
 * xml.output(document);
 * ```
*/
interface XML {
	builder: {
		/**
		 * Permite aceder o objecto que gere a construção ou interpretação de documentos XML.
		 *
		 * @returns Objeto que gere a manipulação de documentos XML.
		 */
		(): javax.xml.parsers.DocumentBuilder;
	}
	create: {
		/**
		 * Cria uma nova instância para manipular XML.
		 *
		 * @example
		 * ```javascript
		 * const xml = _xml.create();
		 * ```
		 *
		 * @returns Nova instância do recurso XML.
		 */
		(): XML;
	}
	factory: {
		/**
		 * Permite aceder a API da fábrica que gera os objetos de construção ou interpretação de documentos XML.
		 *
		 * @returns API da fábrica que gera os objetos de manipulação de documentos XML.
		 */
		(): javax.xml.parsers.DocumentBuilderFactory;
	}
	nodeType: {
		/**
		 * Obtém o identificador para um tipo nó da estrutura do XML.
		 *
		 * @param tipo - Identificador do tipo de nó da estrutura do XML através do nome, suporta:<br/><ul><li>element</li><li>attribute</li><li>text</li><li>cdata-section</li><li>entity-reference</li><li>entity</li><li>processing-instruction</li><li>comment</li><li>document</li><li>document-type</li><li>document-fragment</li><li>notation</li></ul>
		 * @returns Identificador do tipo de nó no XML.
		 */
		(tipo: string): short;
	}
	output: {
		/**
		 * Realiza o output do XML final diretamente para o cliente e também evita o cache do browser.
		 *
		 * @param documento - Objeto que contém a estrutura e dados do documento de XML.
		 */
		(documento: org.w3c.dom.Document): void;
		/**
		 * Realiza o output do ficheiro XML final para o cliente realizar o download final diretamente para o cliente e também evita o cache do browser.
		 *
		 * @param documento - Objeto que contém a estrutura e dados do documento de XML.
		 * @param ficheiroNome - Nome do ficheiro que será indicado para o cliente efetuar o download.
		 */
		(documento: org.w3c.dom.Document, ficheiroNome: string): void;
	}
	parse: {
		/**
		 * Através de um fluxo de entrada de dados de XML obtém o objeto de representação do documento para ser interpretado e processado.
		 *
		 * @param fluxoEntrada - Fluxo de entrada de dados em XML.
		 * @returns Objeto de representação do documento XML obtido.
		 */
		(fluxoEntrada: InputStream): org.w3c.dom.Document;
		/**
		 * Através de um texto XML em string obtém o objeto de representação do documento XML para ser interpretado e processado.
		 *
		 * @param conteudo - Conteúdo XML para ser interpretado e processado.
		 * @returns Objeto de representação do documento XML obtido.
		 */
		(conteudo: string): org.w3c.dom.Document;
		/**
		 * Através de um texto XML em string obtém o objeto de representação do documento XML para ser interpretado e processado.
		 *
		 * @param conteudo - Conteúdo XML para ser interpretado e processado.
		 * @param charset - Código do tipo de codificação de caracteres como:<br/><ul><li>US-ASCII</li><li>ISO-8859-1</li><li>UTF-8</li><li>UTF-16BE</li><li>UTF-16LE</li><li>UTF-16</li></ul>
		 * @returns Objeto de representação do documento XML obtido.
		 */
		(conteudo: string, charset: string): org.w3c.dom.Document;
		/**
		 * Através de um ficheiro XML obtém o objeto de representação do documento XML para ser interpretado e processado.
		 *
		 * @param ficheiro - Ficheiro XML para ser interpretado e processado.
		 * @returns Objeto de representação do documento XML obtido.
		 */
		(ficheiro: File): org.w3c.dom.Document;
	}
	save: {
		/**
		 * Guarda o documento em um fluxo de dados de saída.
		 *
		 * @param documento - Objeto que contém a estrutura e dados do documento de XML.
		 * @param fluxoSaida - Fluxo de dados de saída onde o documento deve ser guardado.
		 */
		(documento: org.w3c.dom.Document, fluxoSaida: OutputStream): void;
		/**
		 * Guarda o documento em um ficheiro.
		 *
		 * @param documento - Objeto que contém a estrutura e dados do documento de XML.
		 * @param ficheiro - Ficheiro de destino onde o documento deve ser guardado.
		 */
		(documento: org.w3c.dom.Document, ficheiro: File): void;
		/**
		 * Guarda o documento no storage da aplicação.
		 *
		 * @param documento - Objeto que contém a estrutura e dados do documento de XML.
		 * @param storage - Destino no storage da aplicação onde o documento deve ser guardado.
		 */
		(documento: org.w3c.dom.Document, storage: typeof _storage): void;
	}
	toString: {
		/**
		 * A partir da definição do documento obtém uma string com o resultado final em XML.
		 *
		 * @returns Todo contéudo XML final em texto.
		 */
		(): string;
		/**
		 * A partir da definição do documento obtém uma string com o resultado final em XML.
		 *
		 * @param documento - Objeto que contém a estrutura e dados do documento de XML.
		 * @returns Todo contéudo XML final em texto.
		 */
		(documento: org.w3c.dom.Document): string;
	}
}
declare const _xml: XML;
export default _xml;