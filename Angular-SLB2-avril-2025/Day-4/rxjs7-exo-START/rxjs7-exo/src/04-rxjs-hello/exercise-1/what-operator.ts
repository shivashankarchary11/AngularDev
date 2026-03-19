/**
 * source (interval)
 * -1-2-3-4-5-6-|--
 *  imagine some logic with whatever operators you like to have the following output
 * -2---6---10--|--
 */

/**
 * - Build a source Observable sending the number 1, then 2, 3 ... until 6 and then complete
 * You have no constraint whether to have the emissions separated by a delay or not.
 * You can use : interval, of, from or what you want to build your source.
 *
 * - Use pipe() and add some operators to have the desired output
 * Possible operators:
 * - map()
 * - take()
 * - filter()
 * - or what you like
 *
 * - Subscribe and show the result
 *
 *  -  if( n % 2 !== 0 ) {
 *    console.log('n is odd')
 *  }else{
 *    console.log('n is even')
 *  }
 */

