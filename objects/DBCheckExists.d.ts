import {org} from '../types';
import DBColumn from './DBColumn';
import Values from './Values';

/**
 * DBCheckExists
 * 
 * Verifica se sequências, tabelas, colunas e indexes existem na base de dados.
 * 
 * @example
 * ```javascript
 * if (!_db.checkExists().table("client")) {
 *     _db.table().create(
 *         "client",
 *         _db.column().setName("id").setType("int").setPrimaryKey(true),
 *         _db.column().setName("name").setType("varchar").setNotNull(true).setDefault()
 *     );
 * }
 * ```
*/
interface DBCheckExists {
	coalesce: {
		(params: string[]): string;
	}
	column: {
		(table: string, column: string): boolean;
	}
	columnDataType: {
		(data: org.netuno.tritao.com.ComponentData): DBColumn;
	}
	concatenation: {
		(param1: string, param2: string): string;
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
	index: {
		(index: string): boolean;
		(tableName: string, columnName: string): boolean;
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
		(name: string): boolean;
		(tableName: string, columnName: string): boolean;
	}
	table: {
		(table: string): boolean;
	}
	unaccent: {
		(input: string): string;
	}
}
export default DBCheckExists;