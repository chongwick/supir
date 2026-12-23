async function* gen() { yield; }
const g = gen();
g.next();
g.throw();
