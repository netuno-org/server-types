import {org} from '../types';
import DBColumn from './DBColumn';
import Values from './Values';

/**
 * DBIndex
 * 
 * Realiza a manipulação de indexes em base de dados.
 * 
 * @example
 * ```javascript
 * if (!_db.checkExists().index("client", "name")) {
 *     _db.index().create(
 *         "client", // Nome da Tabela
 *         "name" // Nome da Coluna
 *     ); // O index client_name_idx será criado criado.
 * }
 * ```
*/
interface DBIndex {
	coalesce: {
		(params: string[]): string;
	}
	columnDataType: {
		(data: org.netuno.tritao.com.ComponentData): DBColumn;
	}
	concatenation: {
		(param1: string, param2: string): string;
	}
	create: {
		(table: string, column: string): DBIndex;
	}
	getBuilder: {
		(): org.netuno.tritao.db.Builder;
	}
	getDataValue: {
		(data: org.netuno.tritao.com.ComponentData): string;
		(data: org.netuno.tritao.com.ComponentData, value: string): string;
	}
	getDatabaseName: {
		(): string;
	}
	getExecutor: {
		(): org.netuno.tritao.db.DBExecutor;
	}
	getHili: {
		(): org.netuno.tritao.hili.Hili;
	}
	getKey: {
		(): string;
	}
	getManager: {
		(): org.netuno.tritao.db.manager.ManagerBase;
	}
	getProteu: {
		(): org.netuno.proteu.Proteu;
	}
	insertInto: {
		(tableName: string, data: Values): long;
	}
	isClickHouse: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isDuckDB: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isH2: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isId: {
		(id: string): boolean;
	}
	isMSSQL: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isMariaDB: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isOracle: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isPostgreSQL: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	searchComparison: {
		(param: string): string;
	}
	sequence: {
		(): boolean;
	}
	unaccent: {
		(input: string): string;
	}
}
export default DBIndex;