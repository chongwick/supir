let cases = Array.from({length:80000}, (_,i)=>`case ${i}:`);
let f = Function('x', `switch(x){${cases.join(' ')} default:0;}`);
for (let i = 0; i < 5000; i++) f(i % 80000);
