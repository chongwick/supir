    assert_equal("\r\n x", "\u00E9 x".encode("US-ASCII", newline: :crlf, undef: :replace, replace: "\n"))
    assert_equal("\r x", "\u00E9 x".encode("US-ASCII", newline: :cr, undef: :replace, replace: "\n"))
    assert_equal("a\n?", "a\r\u2661".encode("US-ASCII", newline: :universal, undef: :replace))
    assert_equal("a\n?", "a\r\u2661".encode("US-ASCII", newline: :lf, undef: :replace))
