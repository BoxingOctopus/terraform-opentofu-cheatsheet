// Which command the site shows: `terraform` or `tofu`. Content is written with `terraform`,
// and rewritten for people who picked OpenTofu.

/** @typedef {'terraform' | 'tofu'} Tool */

const KEY = 'iac-tool';
let current = $state(/** @type {Tool} */ ('terraform'));

export const tool = {
	get current() {
		return current;
	},
	/** @param {Tool} next */
	pick(next) {
		current = next;
		try {
			localStorage.setItem(KEY, next);
		} catch {
			// Storage blocked: the choice lasts for this page view.
		}
	},
	/** Reads the saved choice. Call it once the page has mounted. */
	restore() {
		try {
			if (localStorage.getItem(KEY) === 'tofu') current = 'tofu';
		} catch {
			// Storage blocked.
		}
	}
};

const COMMANDS = /\bterraform(?= (?:init|plan|apply|destroy|validate|fmt|test|output|show|state|import|console|graph|get|workspace|providers|login|force-unlock|version|untaint|taint|refresh)\b)/g;

/** Swaps the command name, e.g. "terraform plan". Leaves `terraform { … }` and the like alone. @param {string} text @param {Tool} t */
export const command = (text, t) => (t === 'tofu' ? text.replace(COMMANDS, 'tofu') : text);

/** Swaps the names in what the tool prints. @param {string} text @param {Tool} t */
export const printed = (text, t) => (t === 'tofu' ? command(text, t).replace(/\bTerraform\b/g, 'OpenTofu') : text);
