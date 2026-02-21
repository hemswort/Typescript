let a1=10;
let b2=20;

console.log('Before addition: a1='+a1+', b2='+b2);
// Addition using destructuring assignment
[a1,b2] =[a1+b2, a1+b2];
console.log('After addition: a1='+a1+', b2='+b2);
