import {java, org} from '../types';
import Values from './Values';
import DataSchema from './DataSchema';
import DBFormWhere from './DBFormWhere';

/**
 * DBFormRelationship
 * 
 * Definição da configuração do objeto Relation para configurar relacionamentos entre tabelas com Join.
*/
interface DBFormRelationship {
	getAlias: {
		(): string;
	}
	getColumn: {
		/**
		 * Returns the name of the column that will be used in the relationship.
		 *
		 * @returns The name of the column.
		 */
		(): string;
	}
	getSubRelations: {
		/**
		 * Returns the sub relationships of the current object.
		 *
		 * @returns The sub relationships
		 */
		(): Values | DataSchema | java.util.Map;
	}
	getTableName: {
		/**
		 * Returns the name of the table to be related.
		 *
		 * @returns The name of the table.
		 */
		(): string;
	}
	getType: {
		/**
		 * Returns the type of the relationship.
		 *
		 * @returns The type of the relationship.
		 */
		(): org.netuno.tritao.db.form.join.RelationshipType;
	}
	getWhere: {
		/**
		 * Returns the filter settings.
		 *
		 * @returns The filter settings.
		 */
		(): DBFormWhere;
	}
	join: {
		/**
		 * Defines a second level of INNER JOIN relationship on the current object.
		 *
		 * @param relation - Second level INNER JOIN relationship.
		 * @returns Current Relation object.
		 */
		(relation: DBFormRelationship): DBFormRelationship;
	}
	leftJoin: {
		/**
		 * Defines a second level of LEFT JOIN relationship on the current object.
		 *
		 * @param relation - Second level LEFT JOIN relationship.
		 * @returns Current Relation object.
		 */
		(relation: DBFormRelationship): DBFormRelationship;
	}
	rightJoin: {
		/**
		 * Defines a second level of RIGHT JOIN relationship on the current object.
		 *
		 * @param relation - Second level RIGHT JOIN relationship.
		 * @returns Current Relation object.
		 */
		(relation: DBFormRelationship): DBFormRelationship;
	}
	setAlias: {
		(alias: string): DBFormRelationship;
	}
	setColumn: {
		/**
		 * Defines the name of the column that will be used in the relationship.
		 *
		 * @param column - The name of the column
		 * @returns Current Relation object.
		 */
		(column: string): DBFormRelationship;
	}
	setSubRelations: {
		/**
		 * Defines the sub relationships of the current object.
		 *
		 * @param subRelations - the sub relationships.
		 * @returns Current Relation object.
		 */
		(subRelations: Values | DataSchema | java.util.Map): DBFormRelationship;
	}
	setTableName: {
		/**
		 * Defines the name of the table to be related.
		 *
		 * @param tableName - The name of the table
		 * @returns Current Relation object.
		 */
		(tableName: string): DBFormRelationship;
	}
	setType: {
		/**
		 * Defines the type of the relationship.
		 *
		 * @param type - The type of the relationship.
		 * @returns Current Relation object.
		 */
		(type: org.netuno.tritao.db.form.join.RelationshipType): DBFormRelationship;
	}
	setWhere: {
		/**
		 * Defines the filter settings.
		 *
		 * @param where - The filter settings.
		 * @returns Current Relation object.
		 */
		(where: DBFormWhere): DBFormRelationship;
	}
	where: {
		/**
		 * Defines the filter settings.
		 *
		 * @param where - The filter settings.
		 * @returns Current Relation object.
		 */
		(where: DBFormWhere): DBFormRelationship;
	}
	whereIf: {
		(condition: boolean, where: DBFormWhere): DBFormRelationship;
	}
}
export default DBFormRelationship;