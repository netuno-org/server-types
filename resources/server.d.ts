import {} from '../types';

/**
 * Server
 * 
 * Interacts with the server and obtains configuration parameters specified in `config.js`, which is in Netuno root folder.
*/
interface Server {
	getHost: {
		/**
		 * Obtém o hostname de rede ou ip configurado do servidor do Netuno, fica especificado no config.js na pasta raíz do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Apresenta nos logs e no terminal o hostname ou IP do servidor:
		 * _log.info(
		 *     _server.getHost()
		 * )
		 * ```
		 *
		 * @returns Network hostname or IP of the Netuno server.
		 */
		(): string;
	}
	getName: {
		/**
		 * Obtém o nome do servidor do Netuno, especificado no config.js na pasta raíz do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Apresenta no output do serviço o nome do servidor:
		 * _log.info(
		 *     _server.getName()
		 * )
		 * ```
		 *
		 * @returns Netuno server name.
		 */
		(): string;
	}
	getPort: {
		/**
		 * Obtém o porto de rede configurado do servidor do Netuno, fica especificado no config.js na pasta raíz do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Apresenta nos logs e no terminal o porto do servidor:
		 * _log.info(
		 *     `Porto do servidor: ${_server.getPort()}`
		 * )
		 * ```
		 *
		 * @returns Network port number of the Netuno server.
		 */
		(): int;
	}
	host: {
		/**
		 * Obtém o hostname de rede ou ip configurado do servidor do Netuno, fica especificado no config.js na pasta raíz do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Apresenta nos logs e no terminal o hostname ou IP do servidor:
		 * _log.info(
		 *     _server.host()
		 * )
		 * ```
		 *
		 * @returns Network hostname or IP of the Netuno server.
		 */
		(): string;
	}
	name: {
		/**
		 * Obtém o nome do servidor do Netuno, especificado no config.js na pasta raíz do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Apresenta no output o nome do servidor:
		 * _out.print(
		 *     _server.name()
		 * )
		 * ```
		 *
		 * @returns Netuno server name.
		 */
		(): string;
	}
	port: {
		/**
		 * Obtém o porto de rede configurado do servidor do Netuno, fica especificado no config.js na pasta raíz do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Apresenta nos logs e no terminal o porto do servidor:
		 * _log.info(
		 *     `Porto do servidor: ${_server.port()}`
		 * )
		 * ```
		 *
		 * @returns Network port number of the Netuno server.
		 */
		(): int;
	}
	print: {
		/**
		 * Prints a message directly to the Netuno server terminal.
		 *
		 * @param message - Message that will be displayed on the server terminal.
		 */
		(message: string): void;
	}
	println: {
		/**
		 * Prints a line with a message directly to the Netuno server terminal.
		 *
		 * @param message - Message that will be displayed on the server terminal.
		 */
		(message: string): void;
	}
	shutdown: {
		/**
		 * Desliga o servidor do Netuno.
		 *
		 * @example
		 * ```javascript
		 * // Finaliza completamente o Netuno:
		 * _server.shutdown()
		 * ```
		 *
		 */
		(): void;
		/**
		 * Desliga o servidor do Netuno depois de alguns tempo.
		 *
		 * @example
		 * ```javascript
		 * // Após 10 segundos finaliza completamente o Netuno:
		 * _server.shutdown(10000)
		 * ```
		 *
		 * @param intervalo - Tempo de atraso para desligar o servidor.
		 */
		(intervalo: int): void;
	}
}
declare const _server: Server;
export default _server;