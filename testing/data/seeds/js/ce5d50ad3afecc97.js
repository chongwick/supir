function search(regexp, string)
{
    return regexp[Symbol.search](string);
}
noInline(search);

var fake = Object.create(RegExp.prototype);
fake.exec = function() { return null; };
fake.lastIndex = 0;

for (var i = 0; i < 1e5; ++i) {
    var result = search(fake, "abc");
    if (result !== -1)
        throw new Error("bad result at " + i + ": " + result);
}

if (numberOfDFGCompiles(search) > 2)
    throw new Error("too many recompiles: " + numberOfDFGCompiles(search));
