import {} from '../types';
import Values from '../objects/Values';

/**
 * Group
 * 
 * Management of the application groups and obtaining the authenticated user's group data.
*/
interface Group {
	all: {
		/**
		 * Obtém a lista de dados de todos os grupo.
		 *
		 * @example
		 * ```javascript
		 * // Retorna todos os grupos existentes.
		 * _out.json(_group.all())
		 * ```
		 *
		 * @returns Lista de todos os dados de todos os grupos.
		 */
		(): Values[];
	}
	allByCode: {
		/**
		 * Obtém todos os grupos a partir do código alternativo.
		 *
		 * @example
		 * ```javascript
		 * // Lista em log os grupos que tem o código exemplo.
		 * const grupos = _group.allByCode("exemplo")
		 * for (const grupo of grupos) {
		 *     _log.info(`Grupo ${grupo.getString("name")}`)
		 * }
		 * ```
		 *
		 * @param codigo - Código alternativo que os grupos podem ter associado.
		 * @returns Lista dos utilizadores encontrados para o código alternativo.
		 */
		(codigo: string): Values[];
	}
	code: {
		/**
		 * Obtém o código alternativo do grupo do utilizador que está autenticado.
		 *
		 * @example
		 * ```javascript
		 * // Código auxiliar do grupo do utilizador autenticado.
		 * _log.info(`Código do Utilizador: ${_group.code()}`)
		 * ```
		 *
		 * @returns Código auxiliar do grupo do utilizador logado.
		 */
		(): string;
	}
	create: {
		/**
		 * Cria o novo grupo.
		 *
		 * @example
		 * ```javascript
		 * // Criar um novo grupo:
		 * _group.create(
		 *     _val.map()
		 *         .set("name", "Exemplo")
		 *         .set("mail", "grupo@exemplo.com")
		 *         // É opcional definir um código alternativo auxiliar:
		 *         .set("code", "identificacao-alternativa-de-exemplo")
		 * )
		 * ```
		 *
		 * @param dadosGrupo - Dados do grupo que vai ser criado.
		 * @returns ID do grupo que foi criado.
		 */
		(dadosGrupo: Values): long;
	}
	createIfNotExists: {
		/**
		 * Cria o utilizador caso não exista ainda.
		 *
		 * @example
		 * ```javascript
		 * // Criar um novo grupo caso não exista ainda:
		 * _group.createIfNotExists(
		 *     _val.map()
		 *         .set("name", "Exemplo")
		 *         .set("mail", "grupo@exemplo.com")
		 *         // É opcional definir um código alternativo auxiliar:
		 *         .set("code", "identificacao-alternativa-de-exemplo")
		 * )
		 * ```
		 *
		 * @param dadosGrupo - Dados do grupo que vai ser criado caso não exista ainda.
		 * @returns It was successfully created.
		 */
		(dadosGrupo: Values): boolean;
	}
	data: {
		/**
		 * Obtém toda a informação de dados do grupo do utilizador que está autenticado.
		 *
		 * @example
		 * ```javascript
		 * // Toda informação do grupo do utilizador autenticado.
		 * _out.json(_group.data())
		 * ```
		 *
		 * @returns Todos os dados do grupo do utilizador logado.
		 */
		(): Values;
	}
	firstByCode: {
		/**
		 * Obtém os dados de um grupo a partir do código alternativo.
		 *
		 * @example
		 * ```javascript
		 * // Grupo que tem o código exemplo.
		 * const grupo = _group.firstByCode("exemplo")
		 * _out.json(grupo)
		 * ```
		 *
		 * @param codigo - Código alternativo que o grupo pode ter associado.
		 * @returns Dados do grupo encontrado com o código alternativo.
		 */
		(codigo: string): Values;
	}
	firstByMail: {
		/**
		 * Obtém os dados de um grupo a partir do e-mail.
		 *
		 * @example
		 * ```javascript
		 * // Grupo obtido a partir do e-mail.
		 * const grupo = _group.firstByMail("grupo@exemplo.com")
		 * _out.json(grupo)
		 * ```
		 *
		 * @param mail - E-mail do grupo.
		 * @returns Dados do grupo encontrado com o e-mail.
		 */
		(mail: string): Values;
	}
	firstByName: {
		/**
		 * Obtém os dados de um grupo a partir do nome.
		 *
		 * @example
		 * ```javascript
		 * // Grupo que tem o nome.
		 * const grupo = _group.firstByName("Exemplo")
		 * _out.json(grupo)
		 * ```
		 *
		 * @param nome - Nome do grupo.
		 * @returns Dados do utilizador encontrado com o nome.
		 */
		(nome: string): Values;
	}
	get: {
		/**
		 * Obtém os dados de um grupo a partir do ID (identificador numérico) ou do UUID (identificador único universal).
		 *
		 * @example
		 * ```javascript
		 * // Grupo obtido a partir do UID.
		 * const grupo = _group.get("0dd572b8-7841-4977-80de-abb9660a0df0")
		 * _out.json(grupo)
		 * ```
		 *
		 * @param idOuUid - Tanto pode ser um ID ou um UID do grupo.
		 * @returns Dados do grupo encontrado.
		 */
		(idOuUid: string): Values;
		/**
		 * Obtém os dados de um grupo a partir do ID (identificador numérico).
		 *
		 * @example
		 * ```javascript
		 * // Grupo obtido a partir do ID.
		 * const grupo = _group.get(1)
		 * _out.json(grupo)
		 * ```
		 *
		 * @param id - Identificador numérico do grupo.
		 * @returns Dados do grupo encontrado.
		 */
		(id: long): Values;
	}
	id: {
		/**
		 * Obtém o identificador numérico do grupo de quem está autenticado.
		 *
		 * @example
		 * ```javascript
		 * // Group ID of the authenticated user.
		 * _log.info(`Group ID: ${_group.id()}`)
		 * ```
		 *
		 * @returns ID (numeric identifier) of the logged-in user's group.
		 */
		(): int;
	}
	load: {
		(): Group;
	}
	name: {
		/**
		 * Obtém o nome completo do grupo do utilizador que está autenticado.
		 *
		 * @example
		 * ```javascript
		 * // Nome do grupo do utilizador autenticado.
		 * _log.info(`Nome do Grupo: ${_group.name()}`)
		 * ```
		 *
		 * @returns Nome do grupo do utilizador logado.
		 */
		(): string;
	}
	remove: {
		/**
		 * Remove o grupo refente ao ID passado.
		 *
		 * @example
		 * ```javascript
		 * // Remove o grupo:
		 * const grupo = _group.firstByCode("exemplo")
		 * _group.remove(
		 *     grupo.getInt("id")
		 * )
		 * ```
		 *
		 * @param id - O ID (identificador númerico) do grupo.
		 * @returns It was successfully deleted.
		 */
		(id: int): boolean;
	}
	search: {
		/**
		 * Pesquisa os grupos que tem alguma ocorrência nos dados com o texto de pesquisa passado.
		 *
		 * @example
		 * ```javascript
		 * // Pesquisa grupos com o nome "Exemplo".
		 * const grupos = _group.search("Exemplo")
		 * for (const grupo of grupos) {
		 *     _log.info(`Grupo encontrado ${grupo.getString("name")}`)
		 * }
		 * ```
		 *
		 * @param termo - Chave de pesquisa.
		 * @returns Lista de dados dos grupos encontrados.
		 */
		(termo: string): Values[];
	}
	searchFirst: {
		/**
		 * O primeiro resultado da pesquisa de grupos que tem alguma ocorrência nos dados do termo passado.
		 *
		 * @example
		 * ```javascript
		 * // O primeiro grupo que tem o e-mail com @exemplo.com.
		 * const grupo = _group.search("@exemplo.com")
		 * _out.json(grupo)
		 * ```
		 *
		 * @param termo - Chave de pesquisa.
		 * @returns Dados do grupo encontrado.
		 */
		(termo: string): Values;
	}
	uid: {
		/**
		 * Obtém o identificador único universal do grupo de quem está autenticado.
		 *
		 * @example
		 * ```javascript
		 * // UUID do grupo do utilizador autenticado.
		 * _log.info(`UID do Grupo: ${_group.uid()}`)
		 * ```
		 *
		 * @returns UUID (identificador único universal) do grupo do utilizador logado.
		 */
		(): string;
	}
	update: {
		/**
		 * Atualiza os dados do grupo referente ao ID passado.
		 *
		 * @example
		 * ```javascript
		 * // Atualiza o grupo:
		 * const grupo = _group.firstByMail("grupo@exemplo.com")
		 * grupo.set("name", "Novo Nome")
		 * _group.update(
		 *     grupo.getInt("id"),
		 *     grupo
		 * )
		 * ```
		 *
		 * @param id - O ID (identificador númerico) do grupo.
		 * @param dadosGrupo - Dados do grupo para atualizar a informação armazenada em base de dados.
		 * @returns It was successfully updated.
		 */
		(id: int, dadosGrupo: Values): boolean;
		/**
		 * Atualiza os dados do grupo referente ao ID passado.
		 *
		 * @example
		 * ```javascript
		 * // Atualiza o utilizador:
		 * const grupo = _group.firstByMail("grupo@exemplo.com")
		 * grupo.set("name", "Novo Nome")
		 * _group.update(
		 *     grupo
		 * )
		 * ```
		 *
		 * @param dadosUtilizador - Dados do grupo para atualizar a informação armazenada em base de dados.
		 * @returns It was successfully updated.
		 */
		(dadosUtilizador: Values): boolean;
	}
}
declare const _group: Group;
export default _group;