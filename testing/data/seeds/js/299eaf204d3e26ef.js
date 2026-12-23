const kTooBig = '(?:(?:' + 'a'.repeat(5462) + '){3}){2}';
const subject = 'b'.repeat(1000);

function assertTooLarge(source) {
  assertThrows(() => new RegExp(source).exec(subject), SyntaxError,
               /Regular expression too large/);
}

// BEGIN_POSITIVE_SUBMATCH / BEGIN_NEGATIVE_SUBMATCH with a non-trivial trace.
assertTooLarge('x(?=' + kTooBig + ')|y');
assertTooLarge('x(?!' + kTooBig + ')|y');
