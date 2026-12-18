import {} from '../types';
import Values from '../objects/Values';
import File from '../objects/File';

/**
 * App
 * 
 * General application parameters.
*/
interface App {
	buildServiceFullURL: {
		(path: string): string;
	}
	buildServiceURL: {
		(path: string): string;
	}
	config: {
		/**
		 * Obtains the application configuration data present in the file in the config folder.
		 *
		 * @example
		 * ```javascript
		 * // Returns the name of the app configured in config/_[environment].json
		 * 
		 * const appName = _app.config().getString("name");
		 * _out.println(`App Name: ${appName}`);
		 * ```
		 *
		 * @returns Returns a structure with the configuration parameters.
		 */
		(): Values;
	}
	configReloaded: {
		/**
		 * Checks whether the application configuration has been changed.
		 *
		 * @example
		 * ```javascript
		 * // Validates whether the configuration has been changed.
		 * 
		 * if (_app.configReloaded()) {
		 *   _out.println(`App config is up to date.`);
		 * }
		 * ```
		 *
		 * @returns Returns whether the configuration was changed and reloaded.
		 */
		(): boolean;
	}
	file: {
		/**
		 * Processes files within the application.
		 *
		 * @example
		 * ```javascript
		 * // Load the full path of the Logo:
		 * const logo = _app.file("public/images/logo.png");
		 * _out.println(`<p>Full logo path: ${logo.fullPath()}</p>`);
		 * // Creates the JSON file within the app at public/data.json:
		 * _app.file("public/data.json").output().writeAndClose(
		 *     _val.map()
		 *         .set("result", true)
		 *         .toJSON(2)
		 * )
		 * // Load the JSON file into the app at public/data.json:
		 * const jsonFile = _app.file("public/data.json")
		 * if (jsonFile.exists()) {
		 *     const data = _val.fromJSON(
		 *         jsonFile.input().readAllAndClose()
		 *     )
		 *     _out.println(`<p>JSON Result: ${data.getString("result")}</p>`)
		 * }
		 * ```
		 *
		 * @param path - Relative file path within the application.
		 * @returns Returns the file object obtained through the path.
		 */
		(path: string): File;
	}
	folder: {
		/**
		 * Tracks all the files present in the folder of the inserted path.
		 *
		 * @param path - Path of the file.
		 * @returns Returns all files present in the folder of the inserted path.
		 */
		(path: string): File;
	}
	getConfig: {
		/**
		 * Obtains the application configuration data present in the file in the config folder.
		 *
		 * @example
		 * ```javascript
		 * // Returns the name of the app configured in config/_[environment].json
		 * 
		 * const appName = _app.config().getString("name");
		 * _out.println(`App Name: ${appName}`);
		 * ```
		 *
		 * @returns Returns a structure with the configuration parameters.
		 */
		(): Values;
	}
	getFile: {
		/**
		 * Processes files within the application.
		 *
		 * @example
		 * ```javascript
		 * // Load the full path of the Logo:
		 * const logo = _app.file("public/images/logo.png");
		 * _out.println(`<p>Full logo path: ${logo.fullPath()}</p>`);
		 * // Creates the JSON file within the app at public/data.json:
		 * _app.file("public/data.json").output().writeAndClose(
		 *     _val.map()
		 *         .set("result", true)
		 *         .toJSON(2)
		 * )
		 * // Load the JSON file into the app at public/data.json:
		 * const jsonFile = _app.file("public/data.json")
		 * if (jsonFile.exists()) {
		 *     const data = _val.fromJSON(
		 *         jsonFile.input().readAllAndClose()
		 *     )
		 *     _out.println(`<p>JSON Result: ${data.getString("result")}</p>`)
		 * }
		 * ```
		 *
		 * @param path - Relative file path within the application.
		 * @returns Returns the file object obtained through the path.
		 */
		(path: string): File;
	}
	getFolder: {
		/**
		 * Tracks all the files present in the folder of the inserted path.
		 *
		 * @param path - Path of the file.
		 * @returns Returns all files present in the folder of the inserted path.
		 */
		(path: string): File;
	}
	getName: {
		/**
		 * Gets the name of the application.
		 *
		 * @example
		 * ```javascript
		 * const appName = _app.name();
		 * ```
		 *
		 * @returns Returns the name of the application.
		 */
		(): string;
	}
	getPath: {
		/**
		 * Provides the file manipulation object for the path within the application.
		 *
		 * @example
		 * ```javascript
		 * // Create the temp folder in the app's root directory.
		 * _app.path("temp").mkdir()
		 * ```
		 *
		 * @param path - Relative path of the file or folder within the application.
		 * @returns Returns the manipulation object to the path.
		 */
		(path: string): File;
	}
	getPathBase: {
		/**
		 * Gets the application root path.
		 *
		 * @example
		 * ```javascript
		 * const appRootPath = _app.pathBase();
		 * ```
		 *
		 * @returns Returns the base location of the application.
		 */
		(): string;
	}
	getPathConfig: {
		/**
		 * Gets the path to the application config folder.
		 *
		 * @example
		 * ```javascript
		 * const configPath = _app.pathConfig();
		 * ```
		 *
		 * @returns Returns the location of the configuration folder.
		 */
		(): string;
	}
	getPathHome: {
		/**
		 * Gets the application root path.
		 *
		 * @example
		 * ```javascript
		 * const appRootPath = _app.pathHome();
		 * ```
		 *
		 * @returns Returns the base location of the application.
		 */
		(): string;
	}
	getPathPublic: {
		/**
		 * Gets the public folder location.
		 *
		 * @example
		 * ```javascript
		 * const publicPath = _app.pathPublic();
		 * ```
		 *
		 * @returns Returns the public folder location.
		 */
		(): string;
	}
	getPathServer: {
		/**
		 * Gets the server folder location.
		 *
		 * @example
		 * ```javascript
		 * const serverPath = _app.pathServer();
		 * ```
		 *
		 * @returns Returns the server folder location.
		 */
		(): string;
	}
	getPathStorage: {
		/**
		 * Gets the storage folder location.
		 *
		 * @example
		 * ```javascript
		 * const storagePath = _app.pathStorage();
		 * ```
		 *
		 * @returns Returns the storage folder location.
		 */
		(): string;
	}
	getSettings: {
		/**
		 * Obtains the application settings data present in the file of the config.
		 *
		 * @example
		 * ```javascript
		 * // Returns the custom settings that are in config/_[environment].json
		 * // in ... "settings": { "maxTickets": 8 } 
		 * 
		 * const maxTickets = _app.settings().getString("maxTickets");
		 * _out.println(`The maximum limit for tickets is: ${maxTickets}`);
		 * ```
		 *
		 * @returns Returns the custom settings.
		 */
		(): Values;
	}
	getUrl: {
		/**
		 * Gets the application url.
		 *
		 * @example
		 * ```javascript
		 * const urlDaApp = _app.url();
		 * ```
		 *
		 * @returns Returns the URL of the application.
		 */
		(): string;
		/**
		 * Gets the URL prefix defined in the configuration, as a custom URL prefix.
		 *
		 * @example
		 * ```javascript
		 * const urlCustom = _app.url('name-of-my-configured-url');
		 * ```
		 *
		 * @param key - Name of the configured url.
		 * @returns Returns the location prefix defined in the configuration.
		 */
		(key: string): string;
	}
	getUrlAdmin: {
		/**
		 * Gets the application url for the administration interface.
		 *
		 * @example
		 * ```javascript
		 * const adminURL = _app.urlAdmin();
		 * ```
		 *
		 * @returns Returns the location prefix of the administration.
		 */
		(): string;
	}
	getUrlFileSystem: {
		/**
		 * Gets the application url for the filesystem folder.
		 *
		 * @example
		 * ```javascript
		 * const fsURL = _app.urlFileSystem();
		 * ```
		 *
		 * @returns Returns the location of the filesystem folder.
		 */
		(): string;
	}
	getUrlFileSystemPrivate: {
		/**
		 * Gets the application url for the private folder.
		 *
		 * @example
		 * ```javascript
		 * const fsPrivateURL = _app.urlFileSystemPrivate();
		 * ```
		 *
		 * @returns Returns the location of the filesystem's private folder.
		 */
		(): string;
	}
	getUrlFileSystemPublic: {
		/**
		 * Gets the application url for the filesystem's public folder.
		 *
		 * @example
		 * ```javascript
		 * const fsPublicURL = _app.urlFileSystemPublic();
		 * ```
		 *
		 * @returns Returns the location of the filesystem's public folder.
		 */
		(): string;
	}
	getUrlFileSystemServer: {
		/**
		 * Gets the application url for the filesystem's server folder.
		 *
		 * @example
		 * ```javascript
		 * const fsServerURL = _app.urlFileSystemServer();
		 * ```
		 *
		 * @returns Returns the location of the filesystem's server folder.
		 */
		(): string;
	}
	getUrlPublic: {
		/**
		 * Gets the application url for the public folder.
		 *
		 * @example
		 * ```javascript
		 * const appPublicURL = _app.urlPublic();
		 * ```
		 *
		 * @returns Returns the location of the public folder.
		 */
		(): string;
	}
	getUrlServices: {
		/**
		 * Gets the application url for the services folder.
		 *
		 * @example
		 * ```javascript
		 * const servicesURL = _app.urlServices();
		 * ```
		 *
		 * @returns Returns the location of the services.
		 */
		(): string;
	}
	getUrlStorage: {
		/**
		 * Gets the application url for the storage folder.
		 *
		 * @example
		 * ```javascript
		 * const appStorageURL = _app.urlStorage();
		 * ```
		 *
		 * @returns Returns the location of the storage folder.
		 */
		(): string;
	}
	isConfigReloaded: {
		/**
		 * Checks whether the application configuration has been changed.
		 *
		 * @example
		 * ```javascript
		 * // Validates whether the configuration has been changed.
		 * 
		 * if (_app.configReloaded()) {
		 *   _out.println(`App config is up to date.`);
		 * }
		 * ```
		 *
		 * @returns Returns whether the configuration was changed and reloaded.
		 */
		(): boolean;
	}
	isFile: {
		/**
		 * Verify if a file exists.
		 *
		 * @param path - Path of the file.
		 * @returns Returns a boolean verification of the existence of the file and tracks it.
		 */
		(path: string): boolean;
	}
	isFolder: {
		/**
		 * Verify if exists a folder in the inserted path.
		 *
		 * @param path - Path of the folder.
		 * @returns Returns a boolean verification of the existence of the file and tracks it folder location.
		 */
		(path: string): boolean;
	}
	name: {
		/**
		 * Gets the name of the application.
		 *
		 * @example
		 * ```javascript
		 * const appName = _app.name();
		 * ```
		 *
		 * @returns Returns the name of the application.
		 */
		(): string;
	}
	path: {
		/**
		 * Provides the file manipulation object for the path within the application.
		 *
		 * @example
		 * ```javascript
		 * // Create the temp folder in the app's root directory.
		 * _app.path("temp").mkdir()
		 * ```
		 *
		 * @param path - Relative path of the file or folder within the application.
		 * @returns Returns the manipulation object to the path.
		 */
		(path: string): File;
	}
	pathBase: {
		/**
		 * Gets the application root path.
		 *
		 * @example
		 * ```javascript
		 * const appRootPath = _app.pathBase();
		 * ```
		 *
		 * @returns Returns the base location of the application.
		 */
		(): string;
	}
	pathConfig: {
		/**
		 * Gets the path to the application config folder.
		 *
		 * @example
		 * ```javascript
		 * const configPath = _app.pathConfig();
		 * ```
		 *
		 * @returns Returns the location of the configuration folder.
		 */
		(): string;
	}
	pathHome: {
		/**
		 * Gets the application root path.
		 *
		 * @example
		 * ```javascript
		 * const appRootPath = _app.pathHome();
		 * ```
		 *
		 * @returns Returns the base location of the application.
		 */
		(): string;
	}
	pathPublic: {
		/**
		 * Gets the public folder location.
		 *
		 * @example
		 * ```javascript
		 * const publicPath = _app.pathPublic();
		 * ```
		 *
		 * @returns Returns the public folder location.
		 */
		(): string;
	}
	pathServer: {
		/**
		 * Gets the server folder location.
		 *
		 * @example
		 * ```javascript
		 * const serverPath = _app.pathServer();
		 * ```
		 *
		 * @returns Returns the server folder location.
		 */
		(): string;
	}
	pathStorage: {
		/**
		 * Gets the storage folder location.
		 *
		 * @example
		 * ```javascript
		 * const storagePath = _app.pathStorage();
		 * ```
		 *
		 * @returns Returns the storage folder location.
		 */
		(): string;
	}
	settings: {
		/**
		 * Obtains the application settings data present in the file of the config.
		 *
		 * @example
		 * ```javascript
		 * // Returns the custom settings that are in config/_[environment].json
		 * // in ... "settings": { "maxTickets": 8 } 
		 * 
		 * const maxTickets = _app.settings().getString("maxTickets");
		 * _out.println(`The maximum limit for tickets is: ${maxTickets}`);
		 * ```
		 *
		 * @returns Returns the custom settings.
		 */
		(): Values;
	}
	url: {
		/**
		 * Gets the application url.
		 *
		 * @example
		 * ```javascript
		 * const urlDaApp = _app.url();
		 * ```
		 *
		 * @returns Returns the URL of the application.
		 */
		(): string;
		/**
		 * Gets the URL prefix defined in the configuration, as a custom URL prefix.
		 *
		 * @example
		 * ```javascript
		 * const urlCustom = _app.url('name-of-my-configured-url');
		 * ```
		 *
		 * @param key - Name of the configured url.
		 * @returns Returns the location prefix defined in the configuration.
		 */
		(key: string): string;
	}
	urlAdmin: {
		/**
		 * Gets the application url for the administration interface.
		 *
		 * @example
		 * ```javascript
		 * const adminURL = _app.urlAdmin();
		 * ```
		 *
		 * @returns Returns the location prefix of the administration.
		 */
		(): string;
	}
	urlFileSystem: {
		/**
		 * Gets the application url for the filesystem folder.
		 *
		 * @example
		 * ```javascript
		 * const fsURL = _app.urlFileSystem();
		 * ```
		 *
		 * @returns Returns the location of the filesystem folder.
		 */
		(): string;
	}
	urlFileSystemPrivate: {
		/**
		 * Gets the application url for the private folder.
		 *
		 * @example
		 * ```javascript
		 * const fsPrivateURL = _app.urlFileSystemPrivate();
		 * ```
		 *
		 * @returns Returns the location of the filesystem's private folder.
		 */
		(): string;
	}
	urlFileSystemPublic: {
		/**
		 * Gets the application url for the filesystem's public folder.
		 *
		 * @example
		 * ```javascript
		 * const fsPublicURL = _app.urlFileSystemPublic();
		 * ```
		 *
		 * @returns Returns the location of the filesystem's public folder.
		 */
		(): string;
	}
	urlFileSystemServer: {
		/**
		 * Gets the application url for the filesystem's server folder.
		 *
		 * @example
		 * ```javascript
		 * const fsServerURL = _app.urlFileSystemServer();
		 * ```
		 *
		 * @returns Returns the location of the filesystem's server folder.
		 */
		(): string;
	}
	urlPublic: {
		/**
		 * Gets the application url for the public folder.
		 *
		 * @example
		 * ```javascript
		 * const appPublicURL = _app.urlPublic();
		 * ```
		 *
		 * @returns Returns the location of the public folder.
		 */
		(): string;
	}
	urlServices: {
		/**
		 * Gets the application url for the services folder.
		 *
		 * @example
		 * ```javascript
		 * const servicesURL = _app.urlServices();
		 * ```
		 *
		 * @returns Returns the location of the services.
		 */
		(): string;
	}
	urlStorage: {
		/**
		 * Gets the application url for the storage folder.
		 *
		 * @example
		 * ```javascript
		 * const appStorageURL = _app.urlStorage();
		 * ```
		 *
		 * @returns Returns the location of the storage folder.
		 */
		(): string;
	}
}
declare const _app: App;
export default _app;