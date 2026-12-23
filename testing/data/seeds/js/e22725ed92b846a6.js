function test(object) {
    let count = 0;
    for (let key in object)
        count += Object.hasOwn(object, key);
    return count;
}

function testString() {
    return test("ab");
}
noInline(testString);

for (let i = 0; i < testLoopCount * 10; ++i) {
    let result = testString();
    if (result !== 2)
        throw new Error("bad result: " + result);
}
