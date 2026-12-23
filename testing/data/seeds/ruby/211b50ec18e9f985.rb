    assert_no_match(/(k\0)\1/i, "k\0\u212a")
    assert_match(/(k)\1/i, "k\u212a")
    assert_match(/(k\0)\1/i, "k\0\u212a\0")
