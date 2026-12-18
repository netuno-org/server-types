import {org} from '../types';
import DBColumn from './DBColumn';
import Values from './Values';

/**
 * DBSequence
 * 
 * Realiza a manipulação de sequências em base de dados.
 * 
 * @example
 * ```javascript
 * if (!_db.checkExists().sequence("client", "name")) {
 *     _db.index().create(
 *         "client", // Nome da Tabela
 *         "name" // Nome da Coluna
 *     ); // O index client_name_idx será criado criado.
 * }
 * ```
*/
interface DBSequence {
	coalesce: {
		(params: string[]): string;
	}
	columnDataType: {
		(data: org.netuno.tritao.com.ComponentData): DBColumn;
	}
	commandNextValue: {
		(sequenceName: string): string;
	}
	concatenation: {
		(param1: string, param2: string): string;
	}
	create: {
		(name: string): DBSequence;
		(name: string, startWith: long): DBSequence;
	}
	drop: {
		(name: string): DBSequence;
	}
	getBuilder: {
		(): org.netuno.tritao.db.Builder;
	}
	getCurrentValue: {
		(sequenceName: string): int;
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
	rename: {
		(oldName: string, newName: string): DBSequence;
	}
	renameIfExists: {
		(oldName: string, newName: string): DBSequence;
	}
	restart: {
		(sequenceName: string, tableName: string, column: string): DBSequence;
		(sequenceName: string, nextValue: long): DBSequence;
	}
	searchComparison: {
		(param: string): string;
	}
	sequence: {
		(): boolean;
	}
	supported: {
		(): boolean;
	}
	syncAll: {
		(): DBSequence;
	}
	unaccent: {
		(input: string): string;
	}
}
export default DBSequence;