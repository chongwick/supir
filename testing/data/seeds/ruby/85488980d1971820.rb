    str = "foo"
    assert_equal(str, str.scrub)
    assert_not_same(str, str.scrub)
    str = "\u3042\u3044"
    assert_equal(str, str.scrub)
    assert_not_same(str, str.scrub)
    str.force_encoding(Encoding::ISO_2022_JP) # dummy encoding
    assert_equal(str, str.scrub)
    assert_not_same(str, str.scrub)
    assert_nothing_raised(ArgumentError) {str.scrub(nil)}
