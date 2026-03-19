import { from, map } from 'rxjs';

console.clear();


/**
 * -1-2-3-4-5-6-|--
 * -2-4-6-8-10-12-|--
 */

/**
 * - Build a source Observable sending the number 1, then 2 until 6.
 * - Use pipe() and map() operator to multiply by 2 the data in the stream
 * - Subscribe and show result
 */

// source.subscribe(x => console.log(x));
