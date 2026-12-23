    assert_equal([0], "abc".unpack("^"))
    assert_equal([2], "abc".unpack("^", offset: 2))
    assert_equal([97, nil, 1], "a".unpack("CC^"))

    assert_raise(ArgumentError) { "".unpack("^!") }
    assert_raise(ArgumentError) { "".unpack("^_") }
