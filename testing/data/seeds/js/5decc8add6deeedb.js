function TestCase(id, expected_output, regexp_source, flags, input) {
  print(id);
  var re = new RegExp(regexp_source, flags);
  var output = input.replace(re, MakeReplaceString);
  assertEquals(expected_output, output, id);
}


function MakeReplaceString() {
  // Arg 0 is the match, n captures follow, n + 1 is offset of match, n + 2 is
  // the subject.
  var l = arguments.length;
  var a = new Array(l - 3);
  a.push(arguments[0]);
  for (var i = 2; i < l - 2; i++) {
    a.push(arguments[i]);
  }
  return "[@" + arguments[l - 2] + ":" + a.join(",") + "]";
}


(function () {
  TestCase(1,
           "ajaxNiceForm.villesHome([@24:#OBJ#])",
           "#OBJ#",
           "g",
           "ajaxNiceForm.villesHome(#OBJ#)");
  TestCase(2,
           "A long string with no non-ASCII characters",
           "Unicode string \u1234",
           "g",
           "A long string with no non-ASCII characters");
})();
