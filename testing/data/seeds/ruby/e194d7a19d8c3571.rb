    assert_equal(0, /(\u212a)\1/i =~ "\u212ak")
    assert_equal(0, /(?:(?<a>\u212a)|(?<a>x))\k<a>/i =~ "\u212ak")
    assert_equal(0, /(?<a>\u212a)\k<a+0>/i =~ "\u212ak")
    assert_nil(/(\u212a)\1/i =~ "\u212a")
