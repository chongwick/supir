depth = typeof(depth) === 'undefined' ? 200000 : depth;

let expectedException = "SyntaxError: Invalid regular expression: regular expression too large";

function test(source)
{
    try {
        new RegExp(source);
    } catch (e) {
        if (e != expectedException)
            throw "Expected \"" + expectedException + "\", but got \"" + e + "\" for: " + source.slice(0, 30) + "...";
    }
}

test(".*" + "(?:".repeat(depth) + "a" + ")".repeat(depth) + ".*");
test("^.*" + "(?:".repeat(depth) + "a" + ")".repeat(depth) + ".*$");
