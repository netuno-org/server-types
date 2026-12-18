import {org} from '../types';
import DBFormRelationship from './DBFormRelationship';
import DBFormWhere from './DBFormWhere';

/**
 * DBFormJoin
 * 
 * Definição da configuração do objeto Join para consultas simplificadas.
*/
interface DBFormJoin {
	getAlias: {
		(): string;
	}
	getJoinType: {
		/**
		 * Returns the type of the joint or the relationship.
		 *
		 * @returns The type of the joint
		 */
		(): org.netuno.tritao.db.form.join.JoinType;
	}
	getRelation: {
		/**
		 * Returns the object with the relationship configuration.
		 *
		 * @returns The object with the relationship configuration.
		 */
		(): DBFormRelationship;
	}
	getTable: {
		/**
		 * Returns the name of the relationship's main table.
		 *
		 * @returns The name of the relationship's main table.
		 */
		(): string;
	}
	getWhere: {
		/**
		 * Returns the Where object with the configuration of conditions for the table to be related.
		 *
		 * @returns The Where object with the configuration of conditions
		 */
		(): DBFormWhere[];
	}
	setAlias: {
		(alias: string): DBFormJoin;
	}
	setJoinType: {
		/**
		 * Defines the type of the joint or the relationship.
		 *
		 * @param joinType - The type of the joint.
		 * @returns Current Join object.
		 */
		(joinType: org.netuno.tritao.db.form.join.JoinType): DBFormJoin;
	}
	setRelation: {
		/**
		 * Defines the object with the relationship configuration.
		 *
		 * @param ralation - The object with the relationship configuration.
		 * @returns Current Join object.
		 */
		(ralation: DBFormRelationship): DBFormJoin;
	}
	setTable: {
		/**
		 * Defines the name of the relationship's main table.
		 *
		 * @param tableName - The name of the query's main table.
		 * @returns Current Join object.
		 */
		(tableName: string): DBFormJoin;
	}
	setWhere: {
		/**
		 * Defines the Where object with the configuration of conditions for the table to be related.
		 *
		 * @param where - The Where object with the configuration of conditions
		 * @returns Current Join object.
		 */
		(where: DBFormWhere[]): DBFormJoin;
	}
}
export default DBFormJoin;