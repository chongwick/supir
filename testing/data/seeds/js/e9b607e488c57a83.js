tmp = 0;
assertTrue(eval("delete XXX"));  // non-existing
assertTrue(eval("delete tmp"));  // existing
assertFalse("tmp" in this);
