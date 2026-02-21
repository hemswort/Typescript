var _a;
var a1 = 10;
var b2 = 20;
console.log('Before addition: a1=' + a1 + ', b2=' + b2);
// Addition using destructuring assignment
_a = [a1 + b2, a1 + b2], a1 = _a[0], b2 = _a[1];
console.log('After addition: a1=' + a1 + ', b2=' + b2);
