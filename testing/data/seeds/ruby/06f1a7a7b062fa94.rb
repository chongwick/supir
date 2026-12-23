    s = "\xE1\r\xC3".force_encoding("UTF-8")
    assert_equal("\uFFFD\n\uFFFD".encode("UTF-16LE"),
                 s.encode("UTF-16LE", invalid: :replace, universal_newline: true))
    assert_equal("\uFFFD\n\uFFFD".encode("UTF-32BE"),
                 s.encode("UTF-32BE", invalid: :replace, lf_newline: true))
    assert_equal("a\uFFFD\nb\uFFFD".encode("UTF-16LE"),
                 "a\xE1\r\nb\xC3".force_encoding("UTF-8").encode("UTF-16LE", invalid: :replace, universal_newline: true))
