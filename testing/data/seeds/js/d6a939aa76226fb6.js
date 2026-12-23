if (/,\;/.source !== ",\\;") {
  throw new Test262Error('#1: /,\\;/');
}

//CHECK#2
if (/ \ /.source !== " \\ ") {
  throw new Test262Error('#2: / \\ /');
}
