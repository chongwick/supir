    assert_equal(0, /(?<h>[g-z]*)/.match("0xff").integer_at(:h, 16))
    assert_equal(0, /(?<b>[2-9]*)/.match("0b11").integer_at(:b, 2))
    assert_equal(0, /(?<o>[89]*)/.match("0o17").integer_at(:o, 8))
    assert_equal(0, /x(?<d>[a-z]*)/.match("x0d42").integer_at(:d))
