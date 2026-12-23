    assert Regexp::NOENCODING
    re = //n
    assert_equal Regexp::NOENCODING, re.options
