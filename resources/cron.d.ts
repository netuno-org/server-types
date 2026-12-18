import {} from '../types';
import Values from '../objects/Values';

/**
 * Cron
 * 
 * Recourse to scheduling of periodic executions. 
 * This resource uses the library <a href="http://www.quartz-scheduler.org/" target="_blank">Quartz Scheduler</a> for execution scheduling.
 * When using Cron, you must configure the expression that defines when the job will run.
 * Below are indications of how the configuration should be performed.
 * 
 * #### Cron expressions supported formats
 * 
 * |FIELD NAME |	MANDATORY |	ACCEPTED VALUES | ALLOWED SPECIAL CHARACTERS |
 * | ------- |:------:|:-----------:|--------------|
 * | Seconds |	YES |	0-59	| , - * / |
 * | Minutes | YES	| 0-59	| , - * / |
 * | Hours	| YES	| 0-23	| , - * / |
 * | Month's day |	YES	| 1-31	| , - * ? / L W |
 * | Month	| YES	| 1-12 or JAN-DEC	| , - * / |
 * | Weekday	| YES	| 1-7 or SUN-SAT	| , - * ? / L # |
 * | Year	| NO	| empty, 1970-2099	| , - * / |
 * 
 * #### Examples of Cron expressions
 * 
 * |EXPRESSION | MEANING |
 * | ------- |------|
 * | 1 * * * * ?	| It runs on the second number 1 of every minute. |
 * | 0 0 12 * * ?	| Starts at 12:00 a.m. every day |
 * | 0 15 10 ? * *	| Starts at 10:15 a.m. every day |
 * | 0 15 10 * * ?	| Starts at 10:15 a.m. every day |
 * | 0 15 10 * * ? *	| Starts at 10:15 a.m. every day |
 * | 0 15 10 * * ? 2005	| Starts at 10:15 a.m. every day during 2005 |
 * | 0 * 14 * * ?	| Starts every minute starting at 2:00 p.m. and ends at 2:59 p.m., every day |
 * | 0 0/5 14 * * ?	| Starts every 5 minutes starting at 2:00 p.m. and ends at 2:55 p.m. every day |
 * | 0 0/5 14,18 * * ?	| It starts every 5 minutes starting at 2:00 p.m. and ends at 2:55 p.m. Afterwards, it starts every 5 minutes starting at 6:00 p.m. and ends at 6:55 p.m., every day |
 * | 0 0-5 14 * * ?	| Starts every minute starting at 2:00 p.m. and ends at 2:05 p.m. every day |
 * | 0 10,44 14 ? 3 WED | It starts at 2:10 p.m. and at 2:44 p.m. every Wednesday in March. |
 * | 0 15 10 ? * MON-FRI	| Starts at 10:15 a.m. every working day of the week (Monday to Friday) |
 * | 0 15 10 15 * ?	| Starts at 10:15 a.m. on the 15th of each month |
 * | 0 15 10 L * ?	| Starts at 10:15 a.m. on the last day of each month |
 * | 0 15 10 L-2 * ?	| Starts at 10:15 a.m. on the penultimate day of each month |
 * | 0 15 10 ? * 6L	| Starts at 10:15 a.m. on the last Friday of every month |
 * | 0 15 10 ? * 6L	| Starts at 10:15 a.m. on the last Friday of every month |
 * | 0 15 10 ? * 6L 2002-2005	| Starts at 10:15 a.m. every last Friday of every month during 2002, 2003, 2004 and 2005 |
 * | 0 15 10 ? * 6#3	| Starts at 10:15 a.m. on the third Friday of every month |
 * | 0 0 12 1/5 * ?	| It starts at 12:00 a.m. every 5 days of each month, starting on the first day of each month. |
 * | 0 11 11 11 11 ?	| It starts every 11th of November at 11:11 a.m. |
*/
interface Cron {
	checkExists: {
		/**
		 * Checks if the scheduled service key exists.
		 *
		 * @example
		 * ```javascript
		 * if (_cron.checkExists("pricesUpdate")) {
		 *     _out.print("The scheduled service 'pricesUpdate' exists!")
		 * }
		 * 
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @returns Whether the scheduled service was found.
		 */
		(key: string): boolean;
	}
	config: {
		/**
		 * Configures periodic scheduling by importing the configuration file.
		 *
		 */
		(): void;
	}
	delete: {
		/**
		 * Removes a service execution schedule.
		 *
		 * @example
		 * ```javascript
		 * _cron.delete("pricesUpdate")
		 * 
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @returns Whether it was possible to delete the scheduled service.
		 */
		(key: string): boolean;
	}
	interrupt: {
		/**
		 * Interrupts a service execution schedule.
		 *
		 * @example
		 * ```javascript
		 * _cron.interrupt("pricesUpdate")
		 * 
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @returns Whether it was possible to stop the scheduled service.
		 */
		(key: string): boolean;
	}
	pause: {
		/**
		 * Changes the execution state to **pause**, in this state the associated service is not executed.
		 *
		 * @example
		 * ```javascript
		 * _cron.pause("pricesUpdate")
		 * 
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @returns Whether it was possible to pause the scheduled service.
		 */
		(key: string): boolean;
	}
	remove: {
		/**
		 * Removes a service execution schedule.
		 *
		 * @example
		 * ```javascript
		 * _cron.remove("pricesUpdate")
		 * 
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @returns Whether it was possible to delete the scheduled service.
		 */
		(key: string): boolean;
	}
	resume: {
		/**
		 * Changes the execution state to **resume**, after a schedule is in the _pause_ state, it can be reactivated via _resume_.
		 *
		 * @example
		 * ```javascript
		 * _cron.resume("pricesUpdate")
		 * 
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @returns Whether it was possible to continue the scheduled service.
		 */
		(key: string): boolean;
	}
	schedule: {
		/**
		 * Creates a service execution schedule.
		 *
		 * @example
		 * ```javascript
		 * _cron.schedule("updatePrices", "1 * * * * ?", "/services/jobs/update-prices",
		 *     _val.map()
		 *         .set("categoryId", 1)
		 *         .set("productId", 1)
		 * )
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @param config - Cron Scheduling Time Expression, see table above.
		 * @param url - URL to be run by the job.
		 * @returns The current Cron instance.
		 */
		(key: string, config: string, url: string): Cron;
		/**
		 * Creates a service execution schedule.
		 *
		 * @example
		 * ```javascript
		 * _cron.schedule("updatePrices", "1 * * * * ?", "/services/jobs/update-prices",
		 *     _val.map()
		 *         .set("categoryId", 1)
		 *         .set("productId", 1)
		 * )
		 * ```
		 *
		 * @param key - Job ID key name.
		 * @param config - Cron Scheduling Time Expression, see table above.
		 * @param url - URL to be run by the job.
		 * @param params - Data to pass as a parameter to service.
		 * @returns The current Cron instance.
		 */
		(key: string, config: string, url: string, params: Values): Cron;
	}
	schedules: {
		/**
		 * List of all application service schedules.
		 *
		 * @returns The list of all scheduled services of the application that are configured in Cron.
		 */
		(): Values;
	}
}
declare const _cron: Cron;
export default _cron;