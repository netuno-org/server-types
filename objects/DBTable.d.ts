import {java, org} from '../types';
import DBColumn from './DBColumn';
import Values from './Values';

/**
 * DBTable
 * 
 * Realiza a manipulação de tabelas em base de dados.
 * 
 * @example
 * ```javascript
 * if (_db.checkExists().table("clients")) {
 *     _db.table().rename(
 *         "clients", // Nome Antigo
 *         "client" // Novo Nome
 *     );
 * }
 * ```
*/
interface DBTable {
	coalesce: {
		(params: string[]): string;
	}
	columnDataType: {
		(data: org.netuno.tritao.com.ComponentData): DBColumn;
	}
	concatenation: {
		(param1: string, param2: string): string;
	}
	coreNames: {
		(): java.lang.String[];
	}
	create: {
		(name: string, columns: DBColumn[]): DBTable;
	}
	drop: {
		(name: string): DBTable;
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
	newColumn: {
		(): DBColumn;
	}
	rename: {
		(oldName: string, newName: string): DBTable;
	}
	renameIfExists: {
		(oldName: string, newName: string): DBTable;
	}
	searchComparison: {
		(param: string): string;
	}
	sequence: {
		(): boolean;
	}
	syncAutoIncrementIds: {
		(): DBTable;
	}
	unaccent: {
		(input: string): string;
	}
}
export default DBTable;