let re = /(\d)(\d)(\d)/g;
const replacer = {
  toString() {
    re.lastIndex = 0;
    return '';
  }
};
function foo(subject) {
  re.lastIndex = -1;
  return subject.replace(re, replacer);
}
assertEquals('abcdefg', foo('abcdefg123456'));
