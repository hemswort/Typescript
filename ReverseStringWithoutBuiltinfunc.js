var newString1 = "Hello, World!";
console.log('Original string: ' + newString1);
// Reverse the string without using built-in functions
var reversedString1 = '';
for (var i = newString1.length - 1; i >= 0; i--) {
    reversedString1 += newString1[i];
}
console.log('Reversed string: ' + reversedString1);
