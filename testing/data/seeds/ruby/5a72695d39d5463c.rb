    assert_equal("\uFFFD\u3042".encode("UTF-16BE"),
                 "\xD8\x00\x30\x42".force_encoding(Encoding::UTF_16BE).
                 scrub)
    assert_equal("\uFFFD\u3042".encode("UTF-16LE"),
                 "\x00\xD8\x42\x30".force_encoding(Encoding::UTF_16LE).
                 scrub)
    assert_equal("\uFFFD".encode("UTF-32BE"),
                 "\xff".force_encoding(Encoding::UTF_32BE).
                 scrub)
    assert_equal("\uFFFD".encode("UTF-32LE"),
                 "\xff".force_encoding(Encoding::UTF_32LE).
                 scrub)
    c = nil
    assert_equal("?\u3042".encode(Encoding::UTF_16LE),
                 "\x00\xD8\x42\x30".force_encoding(Encoding::UTF_16LE).
                   scrub {|e| c = e; "?".encode(Encoding::UTF_16LE)})
    assert_equal("\x00\xD8".force_encoding(Encoding::UTF_16LE), c)
    assert_raise(ArgumentError) {"\uFFFD\u3042".encode("UTF-16BE").scrub("") {}}
