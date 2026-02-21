var _a;
var a = 10;
var b = 20;
console.log('Before swapping: a=' + a + ', b=' + b);
// Swapping using destructuring assignment
_a = [b, a], a = _a[0], b = _a[1];
console.log('After swapping: a=' + a + ', b=' + b);
