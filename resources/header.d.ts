import {java, org} from '../types';
import Values from '../objects/Values';
import File from '../objects/File';
import DataSchema from '../objects/DataSchema';
import InputStream from '../objects/InputStream';
import OutputStream from '../objects/OutputStream';

/**
 * Header
 * 
 * HTTP header management feature.
 * 
 * With the Header feature, you can obtain any parameter coming in the header of the browser request, that is, obtain any information that comes in the HTTP header.
 * But you can also define response parameters in the Header, for example define the response of the HTTP status code or the Content-Type, among others.
 * Main functions:
 * - [response](#response)
 * - [status](#status)
 * - [baseURL](#baseurl)
 * - [uri](#uri)
 * - [url](#url)
 * - [rawHost](#rawhost)
 * - [host](#host)
 * - [port](#port)
 * - [scheme](#scheme)
 * - [clientIP](#clientip)
 * - [contentType](#contenttype)
 * - [contentTypePDF](#contenttypepdf)
 * - [contentTypeJSON](#contenttypejson)
 * - [contentTypeHTML](#contenttypehtml)
 * - [contentTypePlain](#contenttypeplain)
 * - [contentTypePNG](#contenttypepng)
 * - [contentTypeJPG](#contenttypejpg)
 * - [contentTypeCSS](#contenttypecss)
 * - [contentTypeOctetStream](#contenttypeoctetstream)
 * - [acceptJSON](#acceptjson)
 * - [isAcceptJSON](#isacceptjson)
 * - [cache](#cache)
 * - [noCache](#nocache)
 * - [downloadFile](#downloadfile)
 * - [isDelete](#isdelete)
 * - [isGet](#isget)
 * - [isHead](#ishead)
 * - [isOptions](#isoptions)
 * - [isPost](#ispost)
 * - [isPut](#isput)
 * - [isTrace](#istrace)
 * - [isCopy](#iscopy)
 * - [isLink](#islink)
 * - [isUnlink](#isunlink)
 * - [isPatch](#ispatch)
 * - [isPurge](#ispurge)
 * - [isLock](#islock)
 * - [isUnlock](#isunlock)
 * - [isPropFind](#ispropfind)
 * - [isView](#isview)
*/
interface Header {
	acceptJSON: {
		(): boolean;
	}
	add: {
		(index: int, element: java.lang.Object): Values;
		(o: java.lang.Object): Values;
	}
	addAll: {
		(index: int, c: java.lang.Object[]): boolean;
		(c: java.lang.Object[]): boolean;
	}
	as: {
		(o: java.lang.Object): Values;
		(o: java.lang.Object, oDefault: java.lang.Object): Values;
	}
	asBoolean: {
		(index: int): boolean;
		(index: int, defaultValue: boolean): boolean;
		(key: string): boolean;
		(key: string, defaultValue: boolean): boolean;
	}
	asByte: {
		(index: int): byte;
		(index: int, defaultValue: byte): byte;
		(key: string, defaultValue: byte): byte;
	}
	asCalendar: {
		(index: int): java.util.Calendar;
		(index: int, defaultValue: java.util.Calendar): java.util.Calendar;
		(key: string): java.util.Calendar;
		(key: string, defaultValue: java.util.Calendar): java.util.Calendar;
	}
	asDate: {
		(index: int): java.util.Date;
		(index: int, defaultValue: java.util.Date): java.util.Date;
		(key: string): java.util.Date;
		(key: string, defaultValue: java.util.Date): java.util.Date;
	}
	asDouble: {
		(index: int): double;
		(index: int, defaultValue: double): double;
		(key: string): double;
		(key: string, defaultValue: double): double;
	}
	asFile: {
		(index: int): File;
		(key: string): File;
	}
	asFloat: {
		(index: int): float;
		(index: int, defaultValue: float): float;
		(key: string): float;
		(key: string, defaultValue: float): float;
	}
	asHTMLDecode: {
		(key: string): string;
	}
	asHTMLEncode: {
		(key: string): string;
	}
	asInstant: {
		(index: int): java.time.Instant;
		(index: int, defaultValue: java.time.Instant): java.time.Instant;
		(key: string): java.time.Instant;
		(key: string, defaultValue: java.time.Instant): java.time.Instant;
	}
	asInt: {
		(index: int): int;
		(index: int, defaultValue: int): int;
		(key: string, defaultValue: short): int;
	}
	asList: {
		(index: int): any[];
		(index: int, claz: java.lang.Class): any[];
		(index: int, defaultValue: java.lang.Object): any[];
		(index: int, defaultValue: java.lang.Object, claz: java.lang.Class): any[];
		(key: string): any[];
		(key: string, claz: java.lang.Class): any[];
		(key: string, defaultValue: java.lang.Object): any[];
		(key: string, defaultValue: java.lang.Object, claz: java.lang.Class): any[];
	}
	asLocalDate: {
		(index: int): java.time.LocalDate;
		(index: int, defaultValue: java.time.LocalDate): java.time.LocalDate;
		(key: string): java.time.LocalDate;
		(key: string, defaultValue: java.time.LocalDate): java.time.LocalDate;
	}
	asLocalDateTime: {
		(index: int): java.time.LocalDateTime;
		(index: int, defaultValue: java.time.LocalDateTime): java.time.LocalDateTime;
		(key: string): java.time.LocalDateTime;
		(key: string, defaultValue: java.time.LocalDateTime): java.time.LocalDateTime;
	}
	asLocalTime: {
		(index: int): java.time.LocalTime;
		(index: int, defaultValue: java.time.LocalTime): java.time.LocalTime;
		(key: string): java.time.LocalTime;
		(key: string, defaultValue: java.time.LocalTime): java.time.LocalTime;
	}
	asLong: {
		(index: int): long;
		(index: int, defaultValue: long): long;
		(key: string): long;
		(key: string, defaultValue: long): long;
	}
	asMap: {
		(index: int): Values | DataSchema | java.util.Map;
		(index: int, defaultValue: java.lang.Object): Values | DataSchema | java.util.Map;
		(key: string): Values | DataSchema | java.util.Map;
		(key: string, defaultValue: java.lang.Object): Values | DataSchema | java.util.Map;
	}
	asSQLDate: {
		(index: int): java.sql.Date;
		(index: int, defaultValue: java.sql.Date): java.sql.Date;
		(key: string): java.sql.Date;
		(key: string, defaultValue: java.sql.Date): java.sql.Date;
	}
	asSQLTime: {
		(index: int): java.sql.Time;
		(index: int, defaultValue: java.sql.Time): java.sql.Time;
		(key: string): java.sql.Time;
		(key: string, defaultValue: java.sql.Time): java.sql.Time;
	}
	asSQLTimestamp: {
		(index: int): java.sql.Timestamp;
		(index: int, defaultValue: java.sql.Timestamp): java.sql.Timestamp;
		(key: string): java.sql.Timestamp;
		(key: string, defaultValue: java.sql.Timestamp): java.sql.Timestamp;
	}
	asShort: {
		(index: int): short;
		(index: int, defaultValue: short): short;
		(key: string): short;
		(key: string, defaultValue: short): short;
	}
	asString: {
		(index: int): string;
		(index: int, defaultValue: string): string;
		(key: string): string;
		(key: string, defaultValue: string): string;
		(key: string, defaultValue: string, charsetName: string): string;
	}
	asUID: {
		(key: string): java.util.UUID;
		(key: string, defaultValue: string): java.util.UUID;
		(key: string, defaultValue: java.util.UUID): java.util.UUID;
	}
	asUUID: {
		(key: string): java.util.UUID;
		(key: string, defaultValue: string): java.util.UUID;
		(key: string, defaultValue: java.util.UUID): java.util.UUID;
	}
	asValues: {
		/**
		 * Gets the object associated with the index and then casts to Values (Dictionary or List).
		 *
		 * @param index - The index to get the associated object.
		 * @returns Object converted to Values.
		 */
		(index: int): Values;
		/**
		 * Gets the object associated with the index and then casts to Values (Dictionary or List).
		 *
		 * @param index - The index to get the associated object.
		 * @param defaultValue - If it fails to get the value as an object in Values then it returns this default value instead.
		 * @returns Object converted to Values.
		 */
		(index: int, defaultValue: java.lang.Object): Values;
		/**
		 * Gets the object associated with the key and then casts to Values (Dictionary or List).
		 *
		 * @param key - The key to get the associated object.
		 * @returns Object converted to Values.
		 */
		(key: string): Values;
		/**
		 * Gets the object associated with the key and then casts to Values (Dictionary or List).
		 *
		 * @param key - The key to get the associated object.
		 * @param defaultValue - If it fails to get the value as an object in Values then it returns this default value instead.
		 * @returns Object converted to Values.
		 */
		(key: string, defaultValue: java.lang.Object): Values;
	}
	baseFile: {
		(value: java.lang.Object, key: string, content: string): File;
	}
	baseURL: {
		(): string;
	}
	cache: {
		(time: int): Header;
	}
	clear: {
		(): void;
	}
	clientIP: {
		(): string;
	}
	cloneJSON: {
		(): Values;
	}
	compute: {
		(arg0: any, arg1: java.util.function.BiFunction): any;
	}
	computeIfAbsent: {
		(arg0: any, arg1: java.util.function.Function): any;
	}
	computeIfPresent: {
		(arg0: any, arg1: java.util.function.BiFunction): any;
	}
	contains: {
		(o: java.lang.Object): boolean;
		(key: string, value: java.lang.Object): boolean;
	}
	containsAll: {
		(c: any[]): boolean;
	}
	containsKey: {
		(key: java.lang.Object): boolean;
	}
	containsValue: {
		(value: java.lang.Object): boolean;
	}
	contentType: {
		(): string;
		(contentType: string): Header;
	}
	contentTypeCSS: {
		(): Header;
	}
	contentTypeHTML: {
		(): Header;
	}
	contentTypeJPG: {
		(): Header;
	}
	contentTypeJS: {
		(): Header;
	}
	contentTypeJSON: {
		(): Header;
	}
	contentTypeOctetStream: {
		(): Header;
	}
	contentTypePDF: {
		(): Header;
	}
	contentTypePNG: {
		(): Header;
	}
	contentTypePlain: {
		(): Header;
	}
	downloadFile: {
		(fileName: string): Header;
	}
	ensureJail: {
		/**
		 * Set the security restriction on a specific directory for processed objects of the file type, it can only be set once.
		 *
		 * @param jailPath - Path where files will be restricted.
		 */
		(jailPath: string): void;
	}
	entrySet: {
		(): any[];
	}
	filter: {
		(p: java.util.function.Predicate): Values;
		(func: org.graalvm.polyglot.Value): Values;
	}
	find: {
		(key: string, value: java.lang.Object): Values;
		(p: java.util.function.Predicate): java.lang.Object;
		(func: org.graalvm.polyglot.Value): java.lang.Object;
		(filter: Values): Values;
	}
	forEach: {
		(action: java.util.function.BiConsumer): void;
		(action: java.util.function.Consumer): void;
		(func: org.graalvm.polyglot.Value): void;
	}
	forceList: {
		(): Values;
	}
	forceMap: {
		(): Values;
	}
	fromJSON: {
		(content: string): Values;
		(content: org.netuno.psamata.net.Remote$Response): Values;
	}
	get: {
		/**
		 * Gets the original object associated with the key.
		 *
		 * @param key - Key to get the object to associate.
		 * @returns Original object without conversions.
		 */
		(key: int): any;
		/**
		 * Gets the original object associated with the key.
		 *
		 * @param key - Key to get the object to associate.
		 * @returns Original object without conversions.
		 */
		(key: java.lang.Object): java.lang.Object;
		/**
		 * Gets the original object associated with the key.
		 *
		 * @param key - Key to get the object to associate.
		 * @returns Original object without conversions.
		 */
		(key: string): any;
		/**
		 * Gets the original object associated with the key, but cast for the specified class type.
		 *
		 * @param key - Key to get the associated object.
		 * @param type - Class representing the type of object that should be cast.
		 * @returns Original object converted to the type of the defined class.
		 */
		(key: string, type: java.lang.Class): any;
	}
	getBoolean: {
		(index: int): boolean;
		(index: int, defaultValue: boolean): boolean;
		(key: string): boolean;
		(key: string, defaultValue: boolean): boolean;
	}
	getByte: {
		(index: int): byte;
		(index: int, defaultValue: byte): byte;
		(key: string): byte;
		(key: string, defaultValue: byte): byte;
	}
	getCalendar: {
		(index: int): java.util.Calendar;
		(index: int, defaultValue: java.util.Calendar): java.util.Calendar;
		(key: string): java.util.Calendar;
		(key: string, defaultValue: java.util.Calendar): java.util.Calendar;
	}
	getDate: {
		(index: int): java.util.Date;
		(index: int, defaultValue: java.util.Date): java.util.Date;
		(key: string): java.util.Date;
		(key: string, defaultValue: java.util.Date): java.util.Date;
	}
	getDouble: {
		(index: int): double;
		(index: int, defaultValue: double): double;
		(key: string): double;
		(key: string, defaultValue: double): double;
	}
	getFile: {
		(index: int): File;
		(key: string): File;
	}
	getFloat: {
		(index: int): float;
		(index: int, defaultValue: float): float;
		(key: string): float;
		(key: string, defaultValue: float): float;
	}
	getForceList: {
		(): boolean;
	}
	getForceMap: {
		(): boolean;
	}
	getHTMLDecode: {
		(key: string): string;
	}
	getHTMLEncode: {
		(key: string): string;
	}
	getInstant: {
		(index: int): java.time.Instant;
		(index: int, defaultValue: java.time.Instant): java.time.Instant;
		(key: string): java.time.Instant;
		(key: string, defaultValue: java.time.Instant): java.time.Instant;
	}
	getInt: {
		(index: int): int;
		(index: int, defaultValue: int): int;
		(key: string): int;
		(key: string, defaultValue: int): int;
	}
	getKeys: {
		(): java.lang.String[];
	}
	getList: {
		(index: int): any[];
		(index: int, claz: java.lang.Class): any[];
		(index: int, defaultValue: java.lang.Object): any[];
		(index: int, defaultValue: java.lang.Object, claz: java.lang.Class): any[];
		(key: string): any[];
		(key: string, claz: java.lang.Class): any[];
		(key: string, defaultValue: java.lang.Object): any[];
		(key: string, defaultValue: java.lang.Object, claz: java.lang.Class): any[];
	}
	getLocalDate: {
		(index: int): java.time.LocalDate;
		(index: int, defaultValue: java.time.LocalDate): java.time.LocalDate;
		(key: string): java.time.LocalDate;
		(key: string, defaultValue: java.time.LocalDate): java.time.LocalDate;
	}
	getLocalDateTime: {
		(index: int): java.time.LocalDateTime;
		(index: int, defaultValue: java.time.LocalDateTime): java.time.LocalDateTime;
		(key: string): java.time.LocalDateTime;
		(key: string, defaultValue: java.time.LocalDateTime): java.time.LocalDateTime;
	}
	getLocalTime: {
		(index: int): java.time.LocalTime;
		(index: int, defaultValue: java.time.LocalTime): java.time.LocalTime;
		(key: string): java.time.LocalTime;
		(key: string, defaultValue: java.time.LocalTime): java.time.LocalTime;
	}
	getLong: {
		(index: int): long;
		(index: int, defaultValue: long): long;
		(key: string): long;
		(key: string, defaultValue: long): long;
	}
	getMap: {
		(index: int): Values | DataSchema | java.util.Map;
		(index: int, defaultValue: java.lang.Object): Values | DataSchema | java.util.Map;
		(key: string): Values | DataSchema | java.util.Map;
		(key: string, defaultValue: java.lang.Object): Values | DataSchema | java.util.Map;
	}
	getOrDefault: {
		(arg0: java.lang.Object, arg1: any): any;
	}
	getSQLDate: {
		(index: int): java.sql.Date;
		(index: int, defaultValue: java.sql.Date): java.sql.Date;
		(key: string): java.sql.Date;
		(key: string, defaultValue: java.sql.Date): java.sql.Date;
	}
	getSQLTime: {
		(index: int): java.sql.Time;
		(index: int, defaultValue: java.sql.Time): java.sql.Time;
		(key: string): java.sql.Time;
		(key: string, defaultValue: java.sql.Time): java.sql.Time;
	}
	getSQLTimestamp: {
		(index: int): java.sql.Timestamp;
		(index: int, defaultValue: java.sql.Timestamp): java.sql.Timestamp;
		(key: string): java.sql.Timestamp;
		(key: string, defaultValue: java.sql.Timestamp): java.sql.Timestamp;
	}
	getShort: {
		(index: int): short;
		(index: int, defaultValue: short): short;
		(key: string): short;
		(key: string, defaultValue: short): short;
	}
	getSize: {
		(): int;
	}
	getString: {
		(index: int): string;
		(index: int, defaultValue: string): string;
		(key: string): string;
		(key: string, defaultValue: string): string;
		(key: string, defaultValue: string, charsetName: string): string;
	}
	getUID: {
		(key: string): java.util.UUID;
		(key: string, defaultValue: string): java.util.UUID;
		(key: string, defaultValue: java.util.UUID): java.util.UUID;
	}
	getURLCharacterEncoding: {
		/**
		 * Gets the character encoding to be used in formatting for URL (_QueryString_).
		 *
		 * @returns Character encoding code.
		 */
		(): string;
	}
	getUUID: {
		(key: string): java.util.UUID;
		(key: string, defaultValue: string): java.util.UUID;
		(key: string, defaultValue: java.util.UUID): java.util.UUID;
	}
	getValues: {
		/**
		 * Gets all object values stored in both dictionary and list mode.
		 *
		 * @returns List of all obtained values.
		 */
		(): any[];
		/**
		 * Gets the object associated with the index and then casts to Values (Dictionary or List).
		 *
		 * @param index - The index to get the associated object.
		 * @returns Object converted to Values.
		 */
		(index: int): Values;
		/**
		 * Gets the object associated with the index and then casts to Values (Dictionary or List).
		 *
		 * @param index - The index to get the associated object.
		 * @param defaultValue - If it fails to get the value as an object in Values then it returns this default value instead.
		 * @returns Object converted to Values.
		 */
		(index: int, defaultValue: java.lang.Object): Values;
		/**
		 * Gets the object associated with the key and then casts to Values (Dictionary or List).
		 *
		 * @param key - The key to get the associated object.
		 * @returns Object converted to Values.
		 */
		(key: string): Values;
		/**
		 * Gets the object associated with the key and then casts to Values (Dictionary or List).
		 *
		 * @param key - The key to get the associated object.
		 * @param defaultValue - If it fails to get the value as an object in Values then it returns this default value instead.
		 * @returns Object converted to Values.
		 */
		(key: string, defaultValue: java.lang.Object): Values;
	}
	has: {
		(o: java.lang.Object): boolean;
		(key: string): boolean;
		(key: string, value: java.lang.Object): boolean;
	}
	hasKey: {
		(key: string): boolean;
	}
	hasValue: {
		(value: java.lang.Object): boolean;
	}
	host: {
		(): string;
	}
	indexOf: {
		(o: java.lang.Object): int;
	}
	is: {
		(o: java.lang.Object): boolean;
	}
	isAcceptJSON: {
		(): boolean;
	}
	isCopy: {
		(): boolean;
	}
	isDelete: {
		(): boolean;
	}
	isEmpty: {
		(): boolean;
	}
	isGet: {
		(): boolean;
	}
	isHead: {
		(): boolean;
	}
	isJail: {
		/**
		 * Check if the restriction is active for all associated files to be loaded only from a specific directory.
		 *
		 * @returns If the restriction on associated files is active.
		 */
		(): boolean;
	}
	isLink: {
		(): boolean;
	}
	isList: {
		(): boolean;
		(o: java.lang.Object): boolean;
	}
	isLock: {
		(): boolean;
	}
	isLockedAsReadOnly: {
		/**
		 * Check if it is locked in read-only mode.
		 *
		 * @returns Whether it is in read-only mode or not.
		 */
		(): boolean;
	}
	isMap: {
		(): boolean;
		(o: java.lang.Object): boolean;
	}
	isMergeable: {
		(object: java.lang.Object): boolean;
	}
	isOptions: {
		(): boolean;
	}
	isPatch: {
		(): boolean;
	}
	isPost: {
		(): boolean;
	}
	isPropFind: {
		(): boolean;
	}
	isPurge: {
		(): boolean;
	}
	isPut: {
		(): boolean;
	}
	isTrace: {
		(): boolean;
	}
	isUnlink: {
		(): boolean;
	}
	isUnlock: {
		(): boolean;
	}
	isView: {
		(): boolean;
	}
	iterator: {
		(): java.util.Iterator;
	}
	join: {
		(splitter: string): string;
	}
	keySet: {
		(): java.lang.String[];
	}
	keys: {
		(): java.lang.String[];
	}
	keysSorted: {
		(): java.lang.String[];
	}
	keysToString: {
		(splitter: string): string;
		(map: Values | DataSchema | java.util.Map, splitter: string): string;
	}
	lastIndexOf: {
		(o: java.lang.Object): int;
	}
	length: {
		(): int;
	}
	list: {
		(): java.lang.Object[];
		(cls: java.lang.Class): any[];
	}
	listIterator: {
		(): java.util.ListIterator;
		(index: int): java.util.ListIterator;
	}
	listOfValues: {
		(): Values[];
	}
	loadJSON: {
		(input: InputStream): void;
		(input: java.io.Reader): void;
	}
	loadProperties: {
		(input: InputStream): void;
		(input: java.io.Reader): void;
		(properties: java.util.Properties): void;
	}
	loadPropertiesFromString: {
		(data: string): void;
	}
	lockAsReadOnly: {
		/**
		 * Check if it is locked in read-only mode.
		 *
		 * @returns Whether it is in read-only mode or not.
		 */
		(): Values;
	}
	map: {
		(): Values | DataSchema | java.util.Map;
	}
	merge: {
		(object: java.lang.Object): Values;
		(arg0: any, arg1: any, arg2: java.util.function.BiFunction): any;
	}
	method: {
		(): string;
	}
	newList: {
		(): Values;
	}
	newMap: {
		(): Values;
	}
	noCache: {
		(): Header;
	}
	of: {
		(array: any[]): Values;
		(o: java.lang.Object): java.lang.Object;
		(list: any[]): Values;
		(map: Values | DataSchema | java.util.Map): Values;
	}
	ofList: {
		(o: java.lang.Object): Values;
	}
	ofMap: {
		(o: java.lang.Object): Values;
	}
	port: {
		(): string;
	}
	push: {
		(o: java.lang.Object): Values;
	}
	put: {
		(key: java.lang.Object, value: java.lang.Object): java.lang.Object;
		(key: string, value: java.lang.Object): java.lang.Object;
	}
	putAll: {
		(m: Values | DataSchema | java.util.Map): void;
	}
	putIfAbsent: {
		(arg0: any, arg1: any): any;
	}
	rawHost: {
		(): string;
	}
	remove: {
		(i: int): java.lang.Object;
		(o: java.lang.Object): java.lang.Object;
		(arg0: java.lang.Object, arg1: java.lang.Object): boolean;
	}
	removeAll: {
		(): void;
		(c: java.lang.Object[]): boolean;
	}
	replace: {
		(arg0: any, arg1: any): any;
		(arg0: any, arg1: any, arg2: any): boolean;
	}
	replaceAll: {
		(arg0: java.util.function.BiFunction): void;
		(operator: java.util.function.UnaryOperator): void;
		(func: org.graalvm.polyglot.Value): void;
	}
	response: {
		/**
		 * Starts a new instance of SMTP using the STMP configuration of the `default` key.
		 *
		 * @returns The new instance of the SMTP resource based on the `default` STMP configuration.
		 */
		(): Values;
	}
	retainAll: {
		(c: java.lang.Object[]): boolean;
	}
	reversed: {
		(): any[];
		(cls: java.lang.Class): any[];
	}
	reversedValues: {
		(): Values;
	}
	safeString: {
		(object: java.lang.Object): string;
		(object: java.lang.Object, defaultValue: string): string;
	}
	saveJSON: {
		(output: OutputStream): void;
		(output: java.io.Writer): void;
	}
	saveProperties: {
		(output: OutputStream): void;
		(output: java.io.Writer): void;
	}
	scheme: {
		(): string;
	}
	search: {
		(content: string): string;
		(content: string, ignoreCase: boolean): string;
		(content: string, splitter: string): string;
		(content: string, splitter: string, ignoreCase: boolean): string;
		(map: Values | DataSchema | java.util.Map, content: string, splitter: string, ignoreCase: boolean): string;
	}
	set: {
		(index: int, element: java.lang.Object): Values;
		(key: string, value: java.lang.Object): Values;
	}
	setForceList: {
		(forceList: boolean): Values;
	}
	setForceMap: {
		(forceMap: boolean): Values;
	}
	setIfFalse: {
		(key: string, value: boolean): Values;
	}
	setIfGreaterThanZero: {
		(key: string, value: double): Values;
		(key: string, value: float): Values;
		(key: string, value: int): Values;
		(key: string, value: long): Values;
		(key: string, value: short): Values;
	}
	setIfLowerThanZero: {
		(key: string, value: double): Values;
		(key: string, value: float): Values;
		(key: string, value: int): Values;
		(key: string, value: long): Values;
		(key: string, value: short): Values;
	}
	setIfNotEmpty: {
		(key: string, value: string): Values;
	}
	setIfNotZero: {
		(key: string, value: double): Values;
		(key: string, value: float): Values;
		(key: string, value: int): Values;
		(key: string, value: long): Values;
		(key: string, value: short): Values;
	}
	setIfTrue: {
		(key: string, value: boolean): Values;
	}
	setNull: {
		(key: string): Values;
	}
	setURLCharacterEncoding: {
		/**
		 * Defines the character encoding to be used in formatting for URL (_QueryString_).
		 *
		 * @param characterEncoding - Character encoding code.
		 */
		(characterEncoding: string): void;
	}
	size: {
		(): int;
	}
	sizeOfList: {
		(): int;
	}
	sizeOfMap: {
		(): int;
	}
	sort: {
		(c: java.util.Comparator): void;
		(func: org.graalvm.polyglot.Value): void;
	}
	spliterator: {
		(): java.util.Spliterator;
	}
	status: {
		(): int;
		(httpStatus: int): Header;
		(httpStatus: org.netuno.proteu.Proteu$HTTPStatus): Header;
	}
	subList: {
		(fromIndex: int, toIndex: int): java.lang.Object[];
	}
	toArray: {
		(): java.lang.Object[];
		(a: any[]): any[];
	}
	toByteArray: {
		(): byte[];
	}
	toDoubleArray: {
		(): double[];
	}
	toFloatArray: {
		(): float[];
	}
	toFormMap: {
		(): Values;
		(key: string, data: Values): Values;
		(data: Values): Values;
	}
	toIntArray: {
		(): int[];
	}
	toJSON: {
		(): string;
		(htmlEscape: boolean): string;
		(htmlEscape: boolean, indentFactor: int): string;
		(indentFactor: int): string;
		(values: Values[]): string;
		(values: Values[], htmlEscape: boolean): string;
		(values: Values[], htmlEscape: boolean, indentFactor: int): string;
		(values: Values[], indentFactor: int): string;
	}
	toJSONObject: {
		(object: java.lang.Object, htmlEscape: boolean): java.lang.Object;
	}
	toJSONString: {
		(object: java.lang.Object, htmlEscape: boolean, indentFactor: int): string;
	}
	toList: {
		(): java.lang.Object[];
		(cls: java.lang.Class): any[];
	}
	toLongArray: {
		(): long[];
	}
	toMap: {
		(): Values | DataSchema | java.util.Map;
	}
	toProperties: {
		(): string;
	}
	toShortArray: {
		(): short[];
	}
	toStringArray: {
		(): string[];
	}
	typedForEach: {
		(action: java.util.function.BiConsumer): void;
		(action: java.util.function.Consumer): void;
	}
	unset: {
		(key: string): java.lang.Object;
	}
	unsetAll: {
		(): void;
	}
	unvaluedList: {
		(): java.lang.Object[];
		(values: Values): java.lang.Object[];
	}
	unvaluedMap: {
		(): Values | DataSchema | java.util.Map;
		(values: Values): Values | DataSchema | java.util.Map;
	}
	uri: {
		(): string;
	}
	url: {
		(): string;
	}
	values: {
		/**
		 * Gets all object values stored in both dictionary and list mode.
		 *
		 * @returns List of all obtained values.
		 */
		(): java.lang.Object[];
	}
	valuesToString: {
		(splitter: string): string;
		(splitter: string, excludes: string[]): string;
		(splitter: string, excludes: string[], config: Values): string;
		(splitter: string, config: Values): string;
		(map: Values | DataSchema | java.util.Map, splitter: string): string;
		(map: Values | DataSchema | java.util.Map, splitter: string, excludes: string[]): string;
		(map: Values | DataSchema | java.util.Map, splitter: string, excludes: string[], config: Values): string;
		(map: Values | DataSchema | java.util.Map, splitter: string, config: Values): string;
	}
}
declare const _header: Header;
export default _header;