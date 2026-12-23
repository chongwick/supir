    assert_equal [65], "ZA".unpack("C", offset: 1)
    assert_equal [65], "ZA".unpack("C", offset: -1)
    assert_equal ["01000001"], "YZA".unpack("B*", offset: 2)
    assert_equal [nil, nil, nil], "abc".unpack("CCC", offset: 3)
    assert_raise_with_message(ArgumentError, /offset outside of string/) {
      "a".unpack("C", offset: 2)
    }
    assert_raise_with_message(ArgumentError, /offset outside of string/) {
      "a".unpack("C", offset: -2)
    }
    assert_equal [nil], "a".unpack("C", offset: 1)
