let s = "foo";
s.replace(/x.z/g, "");  // Prime the regexp.
s = __native_ConstructConsString("aaaaaaaaaaaaaa", "bbbbbbbbbbbbbbc");
s = __native_ConstructConsString("", s);
s = s.replace(/x.z/g, "");
