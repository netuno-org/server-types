import {org} from '../types';
import DBFormRelationshipLink from './DBFormRelationshipLink';
import DBFormWhere from './DBFormWhere';

/**
 * DBFormLink
 * 
 * Definição da configuração do objeto Link para realcionamento entre formularios.
*/
interface DBFormLink {
	getAlias: {
		/**
		 * Returns the alias of the Link object's main form.
		 *
		 * @returns The alias of the form.
		 */
		(): string;
	}
	getForm: {
		/**
		 * Returns the name of the query's main form.
		 *
		 * @returns The name of the form.
		 */
		(): string;
	}
	getJoinType: {
		/**
		 * Returns the join type used in the relationship.
		 *
		 * @returns The join type (INNER_JOIN, LEFT_JOIN or RIGHT_JOIN).
		 */
		(): org.netuno.tritao.db.form.join.JoinType;
	}
	getRelationLink: {
		/**
		 * Returns the relationship configuration.
		 *
		 * @returns Relationship configuration.
		 */
		(): DBFormRelationshipLink;
	}
	getWhere: {
		/**
		 * Returns the filter configuration for the Link object's main form.
		 *
		 * @returns The filters configuration
		 */
		(): DBFormWhere[];
	}
	link: {
		/**
		 * Defines a second relationship level on the current Link object.
		 *
		 * @param formLink - Name of the form to be listed.
		 * @returns Current Link object.
		 */
		(formLink: string): DBFormLink;
		/**
		 * Defines a second relationship level on the current Link object, with an alias for the related form.
		 *
		 * @param formLink - Name of the form to be linked.
		 * @param alias - The alias of the linked form.
		 * @returns Current Link object.
		 */
		(formLink: string, alias: string): DBFormLink;
		/**
		 * Adds an already configured Link object as a second relationship level on the current Link object.
		 *
		 * @param link - The Link object to be linked.
		 * @returns Current Link object.
		 */
		(link: DBFormLink): DBFormLink;
	}
	setAlias: {
		/**
		 * Defines the alias of the Link object's main form.
		 *
		 * @param alias - The alias of the form.
		 * @returns Current Link object.
		 */
		(alias: string): DBFormLink;
	}
	setForm: {
		/**
		 * Defines the name of the query's main form.
		 *
		 * @param form - The name of the form
		 * @returns Current Link object.
		 */
		(form: string): DBFormLink;
	}
	setJoinType: {
		/**
		 * Defines the join type used in the relationship.
		 *
		 * @param joinType - The join type (INNER_JOIN, LEFT_JOIN or RIGHT_JOIN).
		 * @returns Current Link object.
		 */
		(joinType: org.netuno.tritao.db.form.join.JoinType): DBFormLink;
	}
	setRelationLink: {
		/**
		 * Defines the relationship configuration.
		 *
		 * @param relationLink - The relationship configuration.
		 * @returns Current Link object.
		 */
		(relationLink: DBFormRelationshipLink): DBFormLink;
	}
	setWhere: {
		/**
		 * Defines the filter configuration for the Link object's main form.
		 *
		 * @param where - The filters configuration.
		 * @returns Current Link object.
		 */
		(where: DBFormWhere[]): DBFormLink;
	}
	where: {
		/**
		 * Adds a filter to the linked form, if the filter is valid.
		 *
		 * @param where - The filter configuration.
		 * @returns Current Link object.
		 */
		(where: DBFormWhere): DBFormLink;
	}
	whereIf: {
		/**
		 * Adds a filter to the linked form only if the condition is true.
		 *
		 * @param condition - The condition that determines whether the filter is added.
		 * @param where - The filter configuration.
		 * @returns Current Link object.
		 */
		(condition: boolean, where: DBFormWhere): DBFormLink;
	}
	withInner: {
		/**
		 * Defines the relationship join type as INNER JOIN.
		 *
		 * @returns Current Link object.
		 */
		(): DBFormLink;
	}
	withLeft: {
		/**
		 * Defines the relationship join type as LEFT JOIN.
		 *
		 * @returns Current Link object.
		 */
		(): DBFormLink;
	}
	withRight: {
		/**
		 * Defines the relationship join type as RIGHT JOIN.
		 *
		 * @returns Current Link object.
		 */
		(): DBFormLink;
	}
}
export default DBFormLink;