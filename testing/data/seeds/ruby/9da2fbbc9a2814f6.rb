    invalid = /invalid (?:byte sequence|multibyte char)/n
    assert_syntax_error("#encoding: sjis\n%I \xE2\xE2\xE20\\u0400 ", invalid)
    assert_syntax_error("#encoding: sjis\n%W \xE2\xE2\xE20\\u0400 ", invalid)
