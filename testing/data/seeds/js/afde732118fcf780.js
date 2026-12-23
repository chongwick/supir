const obj = {
    [Symbol.replace]() {},
    a: '\u{D83D}\u{DE0A}'
};
const arr = [obj, obj];
assertEquals('[{"a":"😊"},{"a":"😊"}]', JSON.stringify(arr));
