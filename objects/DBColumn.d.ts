import {org} from '../types';
import Values from './Values';

/**
 * DBColumn
 * 
 * Realiza a manipulação de colunas em base de dados.
 * 
 * @example
 * ```javascript
 * if (!_db.checkExists().column("client", "description")) {
 *     _db.column().rename(
 *         "client", // Tabela
 *         "description", // Nome Antigo
 *         "name" // Novo Nome
 *     );
 * }
 * ```
*/
interface DBColumn {
	changeType: {
		(table: string): DBColumn;
	}
	coalesce: {
		(params: string[]): string;
	}
	columnDataType: {
		(data: org.netuno.tritao.com.ComponentData): DBColumn;
	}
	concatenation: {
		(param1: string, param2: string): string;
	}
	drop: {
		(table: string, column: string): DBColumn;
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
	getDefault: {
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
	getMaxLength: {
		(): int;
	}
	getName: {
		(): string;
	}
	getPrecision: {
		(): int;
	}
	getProteu: {
		(): org.netuno.proteu.Proteu;
	}
	getScale: {
		(): int;
	}
	getTableName: {
		(): string;
	}
	getType: {
		(): org.netuno.tritao.db.manager.DBColumn$Type;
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
	isNotNull: {
		(): boolean;
	}
	isOracle: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isPostgreSQL: {
		(): boolean;
		(builder: org.netuno.tritao.db.Builder): boolean;
	}
	isPrimaryKey: {
		(): boolean;
	}
	rename: {
		(table: string, oldName: string, newName: string): DBColumn;
	}
	renameIfExists: {
		(table: string, oldName: string, newName: string): DBColumn;
	}
	searchComparison: {
		(param: string): string;
	}
	sequence: {
		(): boolean;
	}
	setDefault: {
		(): DBColumn;
		(_default: boolean): DBColumn;
		(_default: double): DBColumn;
		(_default: float): DBColumn;
		(_default: string): DBColumn;
		(_default: long): DBColumn;
	}
	setDefaultAsCurrentDate: {
		(): DBColumn;
	}
	setDefaultAsCurrentTime: {
		(): DBColumn;
	}
	setDefaultAsCurrentTimeStamp: {
		(): DBColumn;
	}
	setDefaultAsNewUUID: {
		(): DBColumn;
	}
	setMaxLength: {
		(maxLength: int): DBColumn;
	}
	setName: {
		(name: string): DBColumn;
	}
	setNotNull: {
		(notNull: boolean): DBColumn;
	}
	setPrecision: {
		(precision: int): DBColumn;
	}
	setPrimaryKey: {
		(primaryKey: boolean): DBColumn;
	}
	setScale: {
		(scale: int): DBColumn;
	}
	setTableName: {
		(tableName: string): DBColumn;
	}
	setType: {
		(typeName: string): DBColumn;
		(type: org.netuno.tritao.db.manager.DBColumn$Type): DBColumn;
	}
	toDefaultDefinition: {
		(): string;
	}
	toPrimaryKeyDefinition: {
		(): string;
	}
	toTypeDefinition: {
		(): string;
	}
	unaccent: {
		(input: string): string;
	}
}
export default DBColumn;