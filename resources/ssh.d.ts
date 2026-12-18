import {org} from '../types';
import SSHConfig from '../objects/SSHConfig';
import Values from '../objects/Values';
import SSHSCP from '../objects/SSHSCP';
import SSHSFTP from '../objects/SSHSFTP';
import SSHSession from '../objects/SSHSession';

/**
 * SSH
 * 
 * Resource to connect, transfer files and execute commands via SSH.
*/
interface SSH {
	close: {
		/**
		 * Closes all open sessions and performs SSH disconnection from the server.
		 *
		 * @returns Current SSH object.
		 */
		(): void;
	}
	config: {
		/**
		 * Starts a new configuration of its own.
		 *
		 * @returns Configuration object loaded from received data.
		 */
		(): SSHConfig;
		/**
		 * Starts a new configuration of its own.
		 *
		 * @param config - Configuration definition data structure.
		 * @returns Configuration object loaded from received data.
		 */
		(config: Values): SSHConfig;
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current SSH resource.
		 */
		(config: SSHConfig): SSH;
	}
	connect: {
		/**
		 * Starts connecting to the server via SSH.
		 *
		 * @returns Current SSH resource.
		 */
		(): SSH;
	}
	disconnect: {
		/**
		 * Closes all open sessions and performs SSH disconnection from the server.
		 *
		 * @returns Current SSH resource.
		 */
		(): SSH;
	}
	enabled: {
		/**
		 * Checks if it is enabled.
		 *
		 * @returns Result whether or not it is activated.
		 */
		(): boolean;
		/**
		 * Sets whether it is enabled.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current SSH resource.
		 */
		(enabled: boolean): SSH;
	}
	getClient: {
		/**
		 * Gets the base SSH client.
		 *
		 * @returns Original base SSH client
		 */
		(): org.netuno.psamata.ssh.SSHClient;
	}
	getConfig: {
		/**
		 * Gets the configuration that is being used.
		 *
		 * @returns Object of the active configuration.
		 */
		(): SSHConfig;
	}
	init: {
		/**
		 * Starts a new instance of SSH using the SSH configuration of the `default` key.
		 *
		 * @returns The new instance of the SSH resource based on the `default` SSH configuration.
		 */
		(): SSH;
		/**
		 * Starts a new instance of SSH from a specific configuration.
		 *
		 * @param configKey - Key of the SSH configuration that will be used.
		 * @returns The new instance of the SSH resource based on the specified SSH configuration.
		 */
		(configKey: string): SSH;
		/**
		 * Starts a new instance of SSH from a configuration that is defined in its own configuration object.
		 *
		 * @param config - Configuration that will be used.
		 * @returns The new instance of the SSH resource based on the defined configuration.
		 */
		(config: SSHConfig): SSH;
	}
	initSCP: {
		/**
		 * Starts SCP session to manage folders and transfer files.
		 *
		 * @returns The SCP session started to execute commands.
		 */
		(): SSHSCP;
	}
	initSFTP: {
		/**
		 * Starts SFTP session to manage folders and transfer files.
		 *
		 * @returns The SFTP session started to execute commands.
		 */
		(): SSHSFTP;
	}
	initSession: {
		/**
		 * Starts SSH session to execute commands.
		 *
		 * @returns The session started to execute commands.
		 */
		(): SSHSession;
	}
	isEnabled: {
		/**
		 * Checks if it is enabled.
		 *
		 * @returns Result whether or not it is activated.
		 */
		(): boolean;
	}
	setConfig: {
		/**
		 * Define outra configuração que deve ser utilizada.
		 *
		 * @param config - Definition of the new configuration.
		 * @returns Current SSH resource.
		 */
		(config: SSHConfig): SSH;
	}
	setEnabled: {
		/**
		 * Sets whether it is enabled.
		 *
		 * @param enabled - Whether it is active or inactive.
		 * @returns Current SSH resource.
		 */
		(enabled: boolean): SSH;
	}
}
declare const _ssh: SSH;
export default _ssh;