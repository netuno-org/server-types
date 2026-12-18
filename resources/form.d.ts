import {java} from '../types';
import Values from '../objects/Values';

/**
 * Form
 * 
 * Responsible for managing application forms programmatically.
*/
interface Form {
	all: {
		(): Values[];
	}
	create: {
		(data: Values): boolean;
	}
	createComponent: {
		(formId: int, data: Values): boolean;
		(formNameOrUid: string, data: Values): boolean;
	}
	createComponentIfNotExists: {
		(formId: int, data: Values): boolean;
		(formNameOrUid: string, data: Values): boolean;
	}
	createField: {
		(formId: int, data: Values): boolean;
		(formNameOrUid: string, data: Values): boolean;
	}
	createFieldIfNotExists: {
		(formId: int, data: Values): boolean;
		(formNameOrUid: string, data: Values): boolean;
	}
	createIfNotExists: {
		(data: Values): boolean;
	}
	dropFieldIfExists: {
		(formId: int, fieldId: int): boolean;
		(formId: int, fieldNameOrUid: string): boolean;
		(formNameOrUid: string, fieldId: int): boolean;
		(formNameOrUid: string, fieldNameOrUid: string): boolean;
		(fieldData: Values): boolean;
	}
	dropIfExists: {
		(id: int): boolean;
		(nameOrUid: string): boolean;
	}
	get: {
		(id: int): Values;
		(nameOrUid: string): Values;
		(data: Values): Values;
	}
	getAllComponents: {
		(formId: int): Values[];
		(formNameOrUid: string): Values[];
	}
	getComponent: {
		(formId: int, id: int): Values;
		(formId: int, nameOrUid: string): Values;
		(formId: int, data: Values): Values;
		(formNameOrUid: string, id: int): Values;
		(formNameOrUid: string, nameOrUid: string): Values;
		(formNameOrUid: string, data: Values): Values;
	}
	getField: {
		(formId: int, id: int): Values;
		(formId: int, nameOrUid: string): Values;
		(formId: int, data: Values): Values;
		(formNameOrUid: string, id: int): Values;
		(formNameOrUid: string, nameOrUid: string): Values;
		(formNameOrUid: string, data: Values): Values;
	}
	mandatoryFields: {
		(formId: int): java.lang.String[];
		(formNameOrUid: string): java.lang.String[];
	}
	sync: {
		(data: Values): boolean;
	}
	syncField: {
		(tableId: int, data: Values): boolean;
		(formNameOrUid: string, data: Values): boolean;
	}
	uniqueFields: {
		(formId: int): java.lang.String[];
		(formNameOrUid: string): java.lang.String[];
	}
}
declare const _form: Form;
export default _form;