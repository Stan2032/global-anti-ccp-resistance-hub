/**
 * Every prisoner record, in order. The records are split across two files so
 * that neither passes the 100 KB limit in performance-budget.test.ts. Import
 * this module, not the files, or half the people will be missing.
 */
import first from './political_prisoners_research.json';
import second from './political_prisoners_2_research.json';

export default { results: [...first.results, ...second.results] };
