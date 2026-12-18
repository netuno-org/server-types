import {java} from '../types';
import Values from './Values';
import DataSchema from './DataSchema';

/**
 * DBFormRelationshipLink
 * 
 * Definição da configuração do objeto RelationLink para configurar realcionamentos entre formularios.
*/
interface DBFormRelationshipLink {
	getAlias: {
		(): string;
	}
	getFormLink: {
		/**
		 * Returns the name of the form to be related.
		 *
		 * @returns The name of the form.
		 */
		(): string;
	}
	getSubLinks: {
		/**
		 * Returns the sub relationships
		 *
		 * @returns The sub relationships.
		 */
		(): Values | DataSchema | java.util.Map;
	}
	hasSubLinks: {
		/**
		 * Returns whether the current object has sub relationships.
		 *
		 * @returns Whether you have it or not.
		 */
		(): boolean;
	}
	setAlias: {
		(alias: string): DBFormRelationshipLink;
	}
	setFormLink: {
		/**
		 * Defines the name of the form to be related.
		 *
		 * @param form - The name of the form
		 * @returns Current RelationLink object.
		 */
		(form: string): DBFormRelationshipLink;
	}
	setSubLinks: {
		/**
		 * Defines the sub relationships
		 *
		 * @param subLinks - The sub relationships
		 * @returns Current RelationLink object.
		 */
		(subLinks: Values | DataSchema | java.util.Map): DBFormRelationshipLink;
	}
}
export default DBFormRelationshipLink;