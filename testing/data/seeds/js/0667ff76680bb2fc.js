assertEquals(7, eval("'foo\u200dbar'").length);
assertEquals(7, eval("'foo\u200cbar'").length);
