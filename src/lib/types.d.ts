import type { Component } from 'svelte';

declare global {
	/** Absolute site origin, set in vite.config.js. */
	const __SITE_URL__: string;
}

/** A code sample. `sample` names a folder or file in /samples, e.g. "state/moved"; otherwise `code` holds the text. */
export interface CardData {
	title: string;
	note?: string;
	sample?: string;
	code?: string;
	lang?: 'hcl' | 'shell' | 'yaml' | 'text';
	/** Full width. Left out, cards with long lines get it. */
	wide?: boolean;
	/** Hides what the sample prints, when it adds nothing. */
	quiet?: boolean;
	/** For `code` that only works with one of the two. Samples know this themselves. */
	only?: 'terraform' | 'tofu';
}

export interface TableData {
	heads: string[];
	rows: string[][];
	/** The first column is words, not code to copy. */
	prose?: boolean;
}

export type Block =
	| { cards: CardData[] }
	/** The first cell of each row is plain code that copies on click; the rest are HTML. */
	| { table: TableData }
	/** Expressions from samples/console with the values both tools gave. */
	| { console: string; title?: string }
	/** `text` is what the page filter matches against. */
	| { diagrams: Component[]; text: string }
	| { pairs: { title: string; why: string; bad: string; good: string }[] }
	/** What the thing is, why you'd use it, and when you wouldn't. HTML. */
	| { about: { what: string; why: string[]; not: string[] } }
	| { callout: { kind?: 'tip' | 'warn' | 'info'; title?: string; html: string } };

export interface Section {
	id: string;
	nav: string;
	title: string;
	intro?: string;
	blocks: Block[];
}

/** One page of the site. Text fields are trusted, hand-written HTML. */
export interface Guide {
	title: string;
	eyebrow: string;
	lede: string;
	description: string;
	filterHint: string;
	sections: Section[];
}
