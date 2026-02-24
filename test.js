import isChar from 'is-char';

console.log('=== is-char Test Suite ===\n');

// Basic checks
console.log('Basic checks:');
console.log(`isChar("a") = ${isChar("a")}`);           // true
console.log(`isChar("ab") = ${isChar("ab")}`);         // false
console.log(`isChar("") = ${isChar("")}`);             // false
console.log(`isChar(1) = ${isChar(1)}`);               // false
console.log(`isChar(null) = ${isChar(null)}`);         // false
console.log(`isChar(undefined) = ${isChar(undefined)}`); // false
console.log(`isChar([]) = ${isChar([])}`);             // false
console.log(`isChar({}) = ${isChar({})}`);             // false

// With exact match option
console.log('\nWith exact match { is: "a" }:');
console.log(`isChar("a", { is: "a" }) = ${isChar("a", { is: "a" })}`);   // true
console.log(`isChar("a", { is: "b" }) = ${isChar("a", { is: "b" })}`);   // false
console.log(`isChar("b", { is: "b" }) = ${isChar("b", { is: "b" })}`);   // true
console.log(`isChar("ab", { is: "a" }) = ${isChar("ab", { is: "a" })}`); // false

// Edge cases
console.log('\nEdge cases:');
console.log(`isChar(" ") = ${isChar(" ")}`);           // true (space is a char)
console.log(`isChar("\\n") = ${isChar("\n")}`);        // true (newline is a char)
console.log(`isChar("\\t") = ${isChar("\t")}`);        // true (tab is a char)
console.log(`isChar("1") = ${isChar("1")}`);            // true
console.log(`isChar("") = ${isChar("")}`);              // false (empty string)
console.log(`isChar("🇸🇪") = ${isChar("🇸🇪")}`);         // false (emoji is 2 code units)

// UTF-16 note
console.log('\nNote: is-char uses UTF-16 code units, so some emojis return false');

console.log('\n=== All tests complete ===');
