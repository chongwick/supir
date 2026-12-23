    s = "0\n" + " " * 5
    assert_equal(0, s.rindex(/.*\S\R/m))
    assert_equal(0, s.rindex(/.*\S\R/m, 4))
    assert_equal(2, "ab0\n   ".rindex(/.*0\n/m))
    assert_equal(0, "abc".rindex(/.*/m, 0))
    assert_equal(3, "abc".rindex(/.*/m))
