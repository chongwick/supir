var s = "foo";
var i;

for (i = 0; i < 18; i++) {
  s = s + s;
}

function repeatRegexp(re) {
  for (i = 0; i < 1000; i++) {
    re.test(s);
  }
}

repeatRegexp(/^bar/);
repeatRegexp(/^foo|^bar|^baz/);
repeatRegexp(/(^bar)/);
repeatRegexp(/(?=^bar)\w+/);
