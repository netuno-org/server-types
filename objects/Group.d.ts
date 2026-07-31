import {java} from '../types';

interface Group {
	getColumns: {
		(): java.lang.String[];
	}
	setColumns: {
		(column: java.lang.String[]): Group;
	}
}
export default Group;