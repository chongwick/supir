Number.prototype.valueOf;
delete Number.prototype.valueOf;
delete Object.prototype.valueOf;
Object.prototype.valueOf = 1.1;

assertEquals('5', JSON.stringify(new Number(5)));
