function replace(string, regexp, replacement)
{
    return string.replace(regexp, replacement);
}
noInline(replace);

var regexp = /a/;
regexp.unrelatedOwnProperty = 42;

for (var i = 0; i < 1e5; ++i) {
    var result = replace("abc", regexp, "X");
    if (result !== "Xbc")
        throw new Error("bad result at " + i + ": " + result);
}

if (numberOfDFGCompiles(replace) > 2)
    throw new Error("too many recompiles: " + numberOfDFGCompiles(replace));
