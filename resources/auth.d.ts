import {java, javax} from '../types';
import Values from '../objects/Values';
import DataSchema from '../objects/DataSchema';

/**
 * Auth
 * 
 * Gathers Netuno's authentication operations, providers, encryption, and others.
 * 
 * @example
 * ```javascript
 * if (_auth.isJWT() && _auth.isAdmin()) {
 *     _log.info('Administrator logged with JWT Token!')
 * }
 * 
 * ```
*/
interface Auth {
	allProvidersConfig: {
		/**
		 * Gets all the authentication providers configuration.
		 *
		 * @example
		 * ```javascript
		 * // Gets the Authentication Providers Settings.
		 * const allProvidersConfig = _auth.allProvidersConfig()
		 * _log.info('Authentication Providers Configuration', allProvidersConfig)
		 * 
		 * ```
		 *
		 * @returns All authentication providers settings.
		 */
		(): Values;
	}
	altchaAdminEnabled: {
		(): boolean;
		(enabled: boolean): Auth;
	}
	altchaEnabled: {
		(): boolean;
		(enabled: boolean): Auth;
	}
	attempt: {
		(): boolean;
	}
	attemptReject: {
		(): boolean;
		(reject: boolean): Auth;
	}
	attemptRejectWithData: {
		(): Values;
		(data: any[]): Auth;
		(data: Values | DataSchema | java.util.Map): Auth;
		(data: Values): Auth;
	}
	attemptsEnabled: {
		/**
		 * Whether or not automatic blocking of failed authentication attempts is enabled.
		 *
		 * @returns Returns whether automatic blocking of consecutive failed authentication attempts is enabled.
		 */
		(): boolean;
		(attemptsEnabled: boolean): Auth;
	}
	attemptsInterval: {
		/**
		 * Number in minutes to set the time interval to perform account blocking.
		 *
		 * @returns Returns the number of minutes for the time interval for the locked account.
		 */
		(): int;
		(attemptsInterval: int): Auth;
	}
	attemptsMaxFails: {
		/**
		 * Maximum number of consecutive failed authentication attempts to trigger account lockout.
		 *
		 * @returns Returns the maximum number of consecutive failed attempts to block authentication.
		 */
		(): int;
		(attemptsMaxFails: int): Auth;
	}
	check: {
		/**
		 * Checks if the password is valid for the authenticated user.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.check(_req.getString('pass'))) {
		 *     _log.info('Valid password!')
		 * } else {
		 *     _log.info('Invalid password!')
		 * }
		 * 
		 * ```
		 *
		 * @param password - Password.
		 * @returns Returns the result of validating authentication data.
		 */
		(password: string): boolean;
		/**
		 * Checks if the authentication data, user and password, are valid.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.check(_req.getString('user'), _req.getString('pass'))) {
		 *     _log.info('Valid login!')
		 * } else {
		 *     _log.info('Invalid login!')
		 * }
		 * 
		 * ```
		 *
		 * @param username - Username.
		 * @param password - Password.
		 * @returns Returns the result of the validating authentication data.
		 */
		(username: string, password: string): boolean;
	}
	checkUserInJWTGroups: {
		(userId: int): boolean;
	}
	crypt: {
		/**
		 * Generates a secure encrypted password for a given user.
		 *
		 * @example
		 * ```javascript
		 * // Generates the secure password to a user.
		 * _log.info('Secure Password: '+ _auth.crypt('my-user', 'my-pass'))
		 * 
		 * ```
		 *
		 * @param username - Username.
		 * @param password - Password.
		 * @returns Returns strong password encryption.
		 */
		(username: string, password: string): string;
	}
	getAllProvidersConfig: {
		/**
		 * Gets all the authentication providers configuration.
		 *
		 * @example
		 * ```javascript
		 * // Gets the Authentication Providers Settings.
		 * const allProvidersConfig = _auth.allProvidersConfig()
		 * _log.info('Authentication Providers Configuration', allProvidersConfig)
		 * 
		 * ```
		 *
		 * @returns All authentication providers settings.
		 */
		(): Values;
	}
	getAttemptRejectWithData: {
		(data: Values): Values;
	}
	getJWTAccessExpires: {
		/**
		 * Sets the time of expiration of the token to the settings in configs.
		 *
		 */
		(): int;
	}
	getJWTGroups: {
		(): Values;
	}
	getJWTKey: {
		(): javax.crypto.SecretKey;
	}
	getJWTRefreshExpires: {
		/**
		 * Updates the time of expiration of the token to the settings in configs.
		 *
		 */
		(): int;
	}
	getJWTSignInData: {
		(): Values;
	}
	getProviderConfig: {
		/**
		 * Gets one specific authentication provider configuration.
		 *
		 * @example
		 * ```javascript
		 * // Gets authentication provider setting to each provider.
		 * _log.info('Google Provider Configuration', _auth.providerConfig('google'))
		 * _log.info('Microsoft Provider Configuration', _auth.providerConfig('microsoft'))
		 * _log.info('GitHub Provider Configuration', _auth.providerConfig('github'))
		 * _log.info('Discord Provider Configuration', _auth.providerConfig('discord'))
		 * _log.info('LDAP Provider Configuration', _auth.providerConfig('ldap'))
		 * 
		 * ```
		 *
		 * @param providerCode - Name of the provider configuration key, which can be:
		 *   - google
		 *   - microsoft
		 *   - github
		 *   - discord
		 *   - ldap
		 * @returns The authentication provider configuration.
		 */
		(providerCode: string): Values;
	}
	getSignInAbortWithData: {
		(data: Values): Values;
	}
	getSignInExtraData: {
		(data: Values): Values;
	}
	isAdmin: {
		/**
		 * Checks if the user that is authenticated is **admin**_istrator_.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.isAdmin()) {
		 *     _log.info('Admin logged in!')
		 * }
		 * 
		 * ```
		 *
		 * @returns If the user that is authenticated is an **admin** (administrator) returns _true_.
		 */
		(): boolean;
	}
	isAltchaAdminEnabled: {
		(): boolean;
	}
	isAltchaEnabled: {
		(): boolean;
	}
	isAttempt: {
		(): boolean;
	}
	isAttemptReject: {
		(): boolean;
	}
	isAttemptsEnabled: {
		/**
		 * Whether or not automatic blocking of failed authentication attempts is enabled.
		 *
		 * @returns Returns whether automatic blocking of consecutive failed authentication attempts is enabled.
		 */
		(): boolean;
	}
	isAttemptsInterval: {
		/**
		 * Number in minutes to set the time interval to perform account blocking.
		 *
		 * @returns Returns the number of minutes for the time interval for the locked account.
		 */
		(): int;
	}
	isAuthenticated: {
		/**
		 * Indicates whether there is someone authenticated processing the request.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.isAuthenticated()) {
		 *     _log.info('There is someone authenticated.')
		 * }
		 * 
		 * ```
		 *
		 * @returns If someone is authenticated, it returns _true_.
		 */
		(): boolean;
	}
	isDev: {
		/**
		 * Checks if the user authenticated is a **dev**_eloper_.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.isDev()) {
		 *     _log.info('Developer logged in!')
		 * }
		 * 
		 * ```
		 *
		 * @returns if the user authenticated is a **dev** (developer) returns _true_.
		 */
		(): boolean;
	}
	isJWT: {
		/**
		 * Indicates whether the user is authenticated with JSON Web Token.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.isJWT()) {
		 *     _log.info('Logged in with JWT!')
		 * }
		 * 
		 * ```
		 *
		 * @returns If the user is authenticated with JSON Web Token returns _true_.
		 */
		(): boolean;
	}
	isJWTEnabled: {
		/**
		 * Verify if the JWT is enable.
		 *
		 * @returns Returns if is enabled.
		 */
		(): boolean;
	}
	isProviderEnabled: {
		/**
		 * Checks whether the authentication provider is active.
		 *
		 * @example
		 * ```javascript
		 * // Checks enabled authentication providers.
		 * _log.info('Google Provider Enabled', _auth.providerEnabled('google'))
		 * _log.info('Microsoft Provider Enabled', _auth.providerEnabled('microsoft'))
		 * _log.info('GitHub Provider Enabled', _auth.providerEnabled('github'))
		 * _log.info('Discord Provider Enabled', _auth.providerEnabled('discord'))
		 * _log.info('LDAP Provider Enabled', _auth.providerEnabled('ldap'))
		 * 
		 * ```
		 *
		 * @param providerCode - Name of the provider configuration key, which can be:
		 *   - google
		 *   - microsoft
		 *   - github
		 *   - discord
		 *   - ldap
		 * @returns If the authentication provider is active returns _true_.
		 */
		(providerCode: string): boolean;
	}
	isSession: {
		/**
		 * Indicates whether the user is authenticated with session.
		 *
		 * @example
		 * ```javascript
		 * if (_auth.isSession()) {
		 *     _log.info('Logged in with session!')
		 * }
		 * 
		 * ```
		 *
		 * @returns If the user is authenticated with JSON Web Token returns _true_.
		 */
		(): boolean;
	}
	isSignInAbort: {
		(): boolean;
	}
	jwtAccessExpires: {
		/**
		 * Sets the time of expiration of the token to the settings in configs.
		 *
		 */
		(): int;
	}
	jwtCheckToken: {
		/**
		 * This method verify the token.
		 *
		 * @param token - Token to be verify.
		 * @returns Returns the validation.
		 */
		(token: string): boolean;
	}
	jwtCheckTokenDataExpiration: {
		(dbToken: Values): boolean;
	}
	jwtCreateAccessToken: {
		(userId: int, contextData: Values): Values;
		/**
		 * This method access to the token of a user and returns the content.
		 *
		 * @param userId - Id of user.
		 * @returns Returns the content of the user inserted.
		 */
		(userId: Values): Values;
	}
	jwtDBRecord: {
		(token: string): Values;
	}
	jwtData: {
		(): Values;
	}
	jwtEnabled: {
		/**
		 * Verify if the JWT is enable.
		 *
		 * @returns Returns if is enabled.
		 */
		(): boolean;
		(enabled: boolean): Auth;
	}
	jwtGroups: {
		(): Values;
	}
	jwtInvalidateToken: {
		(): boolean;
		(token: string): boolean;
	}
	jwtKey: {
		(): javax.crypto.SecretKey;
	}
	jwtRefreshAccessToken: {
		/**
		 * Replaces an old token for the new on inserted.
		 *
		 * @param refreshToken - Replace token.
		 * @returns Returns the updated token.
		 */
		(refreshToken: string): Values;
	}
	jwtRefreshExpires: {
		/**
		 * Updates the time of expiration of the token to the settings in configs.
		 *
		 */
		(): int;
	}
	jwtSignIn: {
		(userId: int, contextData: Values): Auth;
	}
	jwtSignInData: {
		(): Values;
	}
	jwtToken: {
		/**
		 * Verify if exists an authenticated token.
		 *
		 * @returns Returns the token.
		 */
		(): string;
	}
	jwtTokenCheck: {
		/**
		 * Verify if a token exists.
		 *
		 * @returns Returns the validation.
		 */
		(): boolean;
	}
	load: {
		/**
		 * Processes authentication settings.
		 *
		 * @example
		 * ```javascript
		 * // Loads authentication settings.
		 * _auth.load()
		 * ```
		 *
		 * @returns Returns the default Auth resource.
		 */
		(): Auth;
	}
	logout: {
		/**
		 * Signs out the user authenticated.
		 *
		 * @example
		 * ```javascript
		 * // Clears the authentication context.
		 * _auth.logout()
		 * 
		 * ```
		 *
		 * @returns Returns the default Auth resource.
		 */
		(): Auth;
	}
	providerConfig: {
		/**
		 * Gets one specific authentication provider configuration.
		 *
		 * @example
		 * ```javascript
		 * // Gets authentication provider setting to each provider.
		 * _log.info('Google Provider Configuration', _auth.providerConfig('google'))
		 * _log.info('Microsoft Provider Configuration', _auth.providerConfig('microsoft'))
		 * _log.info('GitHub Provider Configuration', _auth.providerConfig('github'))
		 * _log.info('Discord Provider Configuration', _auth.providerConfig('discord'))
		 * _log.info('LDAP Provider Configuration', _auth.providerConfig('ldap'))
		 * 
		 * ```
		 *
		 * @param providerCode - Name of the provider configuration key, which can be:
		 *   - google
		 *   - microsoft
		 *   - github
		 *   - discord
		 *   - ldap
		 * @returns The authentication provider configuration.
		 */
		(providerCode: string): Values;
	}
	providerEnabled: {
		/**
		 * Checks whether the authentication provider is active.
		 *
		 * @example
		 * ```javascript
		 * // Checks enabled authentication providers.
		 * _log.info('Google Provider Enabled', _auth.providerEnabled('google'))
		 * _log.info('Microsoft Provider Enabled', _auth.providerEnabled('microsoft'))
		 * _log.info('GitHub Provider Enabled', _auth.providerEnabled('github'))
		 * _log.info('Discord Provider Enabled', _auth.providerEnabled('discord'))
		 * _log.info('LDAP Provider Enabled', _auth.providerEnabled('ldap'))
		 * 
		 * ```
		 *
		 * @param providerCode - Name of the provider configuration key, which can be:
		 *   - google
		 *   - microsoft
		 *   - github
		 *   - discord
		 *   - ldap
		 * @returns If the authentication provider is active returns _true_.
		 */
		(providerCode: string): boolean;
	}
	setAltchaAdminEnabled: {
		(enabled: boolean): Auth;
	}
	setAltchaEnabled: {
		(enabled: boolean): Auth;
	}
	setAttemptReject: {
		(reject: boolean): Auth;
	}
	setAttemptRejectWithData: {
		(data: any[]): Auth;
		(data: Values | DataSchema | java.util.Map): Auth;
		(data: Values): Auth;
	}
	setAttemptsEnabled: {
		(enabled: boolean): Auth;
	}
	setAttemptsInterval: {
		(attemptsInterval: int): Auth;
	}
	setJWTEnabled: {
		(enabled: boolean): Auth;
	}
	setJWTSignIn: {
		(userId: int, contextData: Values): Auth;
	}
	setSignInAbort: {
		(abort: boolean): Auth;
	}
	setSignInAbortWithData: {
		(data: any[]): Auth;
		(data: Values | DataSchema | java.util.Map): Auth;
		(data: Values): Auth;
	}
	setSignInExtraData: {
		(data: any[]): Auth;
		(data: Values | DataSchema | java.util.Map): Auth;
		(data: Values): Auth;
	}
	signInAbort: {
		(): boolean;
		(abort: boolean): Auth;
	}
	signInAbortWithData: {
		(): Values;
		(data: any[]): Auth;
		(data: Values | DataSchema | java.util.Map): Auth;
		(data: Values): Auth;
	}
	signInExtraData: {
		(): Values;
		(data: any[]): Auth;
		(data: Values | DataSchema | java.util.Map): Auth;
		(data: Values): Auth;
	}
}
declare const _auth: Auth;
export default _auth;