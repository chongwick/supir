const termCount = 30000;
const testRegExp = new RegExp("^" + "a?".repeat(termCount) + "$");
const execRegExp = new RegExp("^" + "a?".repeat(termCount) + "(b)?$");
const subject = "a";

function foldableTest() {
    return testRegExp.test(subject);
}
noInline(foldableTest);

function foldableExec() {
    return execRegExp.exec(subject);
}
noInline(foldableExec);

for (let i = 0; i < testLoopCount; i++) {
    if (!foldableTest())
        throw new Error("test() folded to false at iteration " + i);
    if (foldableExec() === null)
        throw new Error("exec() folded to null at iteration " + i);
}
