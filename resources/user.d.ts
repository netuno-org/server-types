import {} from '../types';
import Values from '../objects/Values';

/**
 * User
 * 
 * Management of the users of the application and obtaining the data of the authenticated user.
*/
interface User {
	all: {
		/**
		 * Gets the list of data for all users.
		 *
		 * @example
		 * ```javascript
		 * // Returns all existing users.
		 * _out.json(_user.all())
		 * ```
		 *
		 * @returns List of all data for all users.
		 */
		(): Values[];
	}
	allByCode: {
		/**
		 * Gets all users from the alternative code.
		 *
		 * @example
		 * ```javascript
		 * // Lists users who have the sample code in the log.
		 * const users = _user.allByCode("sample")
		 * for (const user of users) {
		 *     _log.info(`User ${user.getString("name")}`)
		 * }
		 * ```
		 *
		 * @param code - Alternative code that users may have associated.
		 * @returns List of users found for the alternative code.
		 */
		(code: string): Values[];
	}
	allProvidersData: {
		(): Values;
		(userId: int): Values;
	}
	authHistoryForceUnlock: {
		(): void;
		(userId: int): void;
	}
	authHistoryLatest: {
		(): Values;
		(userId: int): Values;
	}
	authHistoryLatestIsLocked: {
		(): boolean;
		(userId: int): boolean;
	}
	checkAuthHistoryConsecutiveFailure: {
		(id: int): boolean;
	}
	code: {
		/**
		 * Gets the alternative code of the user who is authenticated.
		 *
		 * @example
		 * ```javascript
		 * // Auxiliary code of the authenticated user.
		 * _log.info(`User Code: ${_user.code()}`)
		 * ```
		 *
		 * @returns Auxiliary code of the logged user.
		 */
		(): string;
	}
	create: {
		/**
		 * Creates the new user.
		 *
		 * @example
		 * ```javascript
		 * // Create a new user:
		 * const group = _group.firstByCode("samle")_user.create(
		 *     _val.map()
		 *         .set("name", "Full Name")
		 *         .set("mail", "user@sample.com")
		 *         .set("user", "username")
		 *         .set("pass", "SecretPassword123")
		 *         .set("group_id", group.getInt("id"))
		 *         // It is optional to define an auxiliary alternative code:
		 *         .set("code", "example-alternative-identification")
		 * )
		 * ```
		 *
		 * @param dataUser - Data of the user to be created.
		 * @returns User ID that was created.
		 */
		(dataUser: Values): long;
	}
	createIfNotExists: {
		/**
		 * Creates the user if it does not exist yet.
		 *
		 * @example
		 * ```javascript
		 * // Create a new user if it doesn't exist yet:
		 * const group = _group.firstByCode("generic")
		 * _user.createIfNotExists(
		 *     _val.map()
		 *         .set("name", "Full Name")
		 *         .set("mail", "user@sample.com")
		 *         .set("user", "username")
		 *         .set("pass", "SecretPassword123")
		 *         .set("group_id", group.getInt("id"))
		 *         // It is optional to define an auxiliary alternative code:
		 *         .set("code", "example-alternative-identification")
		 * )
		 * ```
		 *
		 * @param userData - Data of the user to be created if it does not exist yet.
		 * @returns It was successfully created.
		 */
		(userData: Values): boolean;
	}
	data: {
		/**
		 * It obtains all the data information of the user who is authenticated.
		 *
		 * @example
		 * ```javascript
		 * // All information of the authenticated user.
		 * _out.json(_user.data())
		 * ```
		 *
		 * @returns All data of the logged user.
		 */
		(): Values;
	}
	firstByCode: {
		/**
		 * Gets a user's data from the alternate code.
		 *
		 * @example
		 * ```javascript
		 * // User who has the sample code.
		 * const user = _user.firstByCode("sample")
		 * _out.json(user)
		 * ```
		 *
		 * @param code - Alternative code that the user may have associated.
		 * @returns User data found with the alternative code.
		 */
		(code: string): Values;
	}
	firstByMail: {
		/**
		 * Retrieves a user's data from email.
		 *
		 * @example
		 * ```javascript
		 * // User obtained from email.
		 * const user = _user.firstByMail("user@example.com")
		 * _out.json(user)
		 * ```
		 *
		 * @param mail - User e-mail.
		 * @returns User data found with the email.
		 */
		(mail: string): Values;
	}
	firstByName: {
		/**
		 * Gets a user's data from the full name.
		 *
		 * @example
		 * ```javascript
		 * // User who has the full name.
		 * const user = _user.firstByName("Full Name")
		 * _out.json(user)
		 * ```
		 *
		 * @param name - Full name of the user.
		 * @returns User data found with full name.
		 */
		(name: string): Values;
	}
	firstByUser: {
		/**
		 * It obtains a user's data from the user name, the same name used in the login.
		 *
		 * @example
		 * ```javascript
		 * // User from username.
		 * const user = _user.firstByMail("user@example.com")
		 * _out.json(user)
		 * ```
		 *
		 * @param user - Username of the user.
		 * @returns User data found with username.
		 */
		(user: string): Values;
	}
	get: {
		/**
		 * It obtains a user's data from the ID (numeric identifier), the UUID (universal unique identifier) or the user name.
		 *
		 * @example
		 * ```javascript
		 * // User obtained from the UUID.
		 * const user = _user.get("7901e01c-c53e-42c2-980d-9f928090422f")
		 * _out.json(user)
		 * ```
		 *
		 * @param idOrUidOrUsername - It can be either an ID, or a UUID, or the username.
		 * @returns User data found.
		 */
		(idOrUidOrUsername: string): Values;
		/**
		 * Gets a user's data from the ID (numeric identifier).
		 *
		 * @example
		 * ```javascript
		 * // User obtained from the ID.
		 * const user = _user.get(1)
		 * _out.json(user)
		 * ```
		 *
		 * @param id - Numeric identifier of the user.
		 * @returns User data found.
		 */
		(id: long): Values;
	}
	hasProvider: {
		(userId: int, providerCode: string): boolean;
		(providerCode: string): boolean;
	}
	id: {
		/**
		 * Gets the numeric identifier of who is authenticated.
		 *
		 * @example
		 * ```javascript
		 * // Authenticated user ID.
		 * _log.info(`User ID: ${_user.id()}`)
		 * ```
		 *
		 * @returns ID (numeric identifier) of the logged in user.
		 */
		(): int;
	}
	load: {
		(): User;
	}
	name: {
		/**
		 * Gets the full name of the user who is authenticated.
		 *
		 * @example
		 * ```javascript
		 * // Authenticated user name.
		 * _log.info(`Full name of the User: ${_user.name()}`)
		 * ```
		 *
		 * @returns Full name of the logged in user.
		 */
		(): string;
	}
	noPassword: {
		(active: boolean): boolean;
		(id: int, active: boolean): boolean;
	}
	password: {
		(id: int, password: string): boolean;
		(password: string): boolean;
	}
	providerData: {
		(userId: int, providerCode: string): Values;
		(providerCode: string): Values;
	}
	providerDataByUid: {
		(uid: string): Values;
	}
	providerLDAP: {
		(active: boolean): boolean;
		(id: int, active: boolean): boolean;
	}
	remove: {
		/**
		 * Removes the user referring to the passed ID.
		 *
		 * @example
		 * ```javascript
		 * // Removes the user:
		 * const user = _user.firstByCode("sample")
		 * _user.remove(
		 *     user.getInt("id")
		 * )
		 * ```
		 *
		 * @param id - The user's ID (numeric identifier).
		 * @returns It was successfully deleted.
		 */
		(id: int): boolean;
	}
	search: {
		/**
		 * Searches for users who have an occurrence in the data with the past search text.
		 *
		 * @example
		 * ```javascript
		 * // Searches for users with the surname "Last Name".
		 * const users = _user.search("Last Name")
		 * for (const user of users) {
		 *     _log.info(`User found ${user.getString("name")}`)
		 * }
		 * ```
		 *
		 * @param term - Search key.
		 * @returns List of user data found.
		 */
		(term: string): Values[];
	}
	searchFirst: {
		/**
		 * The first result of the user search that has any occurrence in the past term data.
		 *
		 * @example
		 * ```javascript
		 * // The first user to have an e-mail with @example.com.
		 * const user = _user.search("@example.com")
		 * _out.json(user)
		 * ```
		 *
		 * @param term - Search key.
		 * @returns User data found.
		 */
		(term: string): Values;
	}
	setNoPassword: {
		(active: boolean): boolean;
		(id: int, active: boolean): boolean;
	}
	setPassword: {
		(id: int, password: string): boolean;
		(password: string): boolean;
	}
	setProviderLDAP: {
		(active: boolean): boolean;
		(id: int, active: boolean): boolean;
	}
	uid: {
		/**
		 * Gets the universal unique identifier of who is authenticated.
		 *
		 * @example
		 * ```javascript
		 * // UUID of the authenticated user.
		 * _log.info(`User UID: ${_user.uid()}`)
		 * ```
		 *
		 * @returns UUID (universal unique identifier) of the logged in user.
		 */
		(): string;
	}
	update: {
		/**
		 * Updates user data for the past ID.
		 *
		 * @example
		 * ```javascript
		 * // Updates the user:
		 * const userData = _user.firstByMail("user.mail@example.com")
		 * userData.set("pass", "NewSecretPassword123")
		 * _user.update(
		 *     userData.getInt("id"),
		 *     userData,
		 *     true
		 * )
		 * ```
		 *
		 * @param id - The user's ID (numeric identifier).
		 * @param userData - User data to update the information stored in the database.
		 * @returns It was successfully updated.
		 */
		(id: int, userData: Values): boolean;
		/**
		 * Updates user data for the past ID.
		 *
		 * @example
		 * ```javascript
		 * // Updates the user:
		 * const userData = _user.firstByMail("user.mail@example.com")
		 * userData.set("pass", "NewSecretPassword123")
		 * _user.update(
		 *     userData.getInt("id"),
		 *     userData,
		 *     true
		 * )
		 * ```
		 *
		 * @param id - The user's ID (numeric identifier).
		 * @param userData - User data to update the information stored in the database.
		 * @param changePassword - Whether to change the password or password.
		 * @returns It was successfully updated.
		 */
		(id: int, userData: Values, changePassword: boolean): boolean;
		/**
		 * Updates user data for the ID defined in the passed data structure.
		 *
		 * @example
		 * ```javascript
		 * // Updates the user:
		 * const userData = _user.firstByMail("user.mail@example.com")
		 * userData.set("pass", "NewSecretPassword123")
		 * _user.update(
		 *     userData,
		 *     true
		 * )
		 * ```
		 *
		 * @param userData - User data to update the information stored in the database.
		 * @returns It was successfully updated.
		 */
		(userData: Values): boolean;
		/**
		 * Updates user data for the ID defined in the passed data structure.
		 *
		 * @example
		 * ```javascript
		 * // Updates the user:
		 * const userData = _user.firstByMail("user.mail@example.com")
		 * userData.set("pass", "NewSecretPassword123")
		 * _user.update(
		 *     userData,
		 *     true
		 * )
		 * ```
		 *
		 * @param userData - User data to update the information stored in the database.
		 * @param changePassword - Whether to change the password or password.
		 * @returns It was successfully updated.
		 */
		(userData: Values, changePassword: boolean): boolean;
	}
	user: {
		/**
		 * Gets the full username of who is authenticated.
		 *
		 * @example
		 * ```javascript
		 * // Authenticated username.
		 * _log.info(`Full name of the User: ${_user.user()}`)
		 * ```
		 *
		 * @returns Username of the logged in user.
		 */
		(): string;
	}
}
declare const _user: User;
export default _user;