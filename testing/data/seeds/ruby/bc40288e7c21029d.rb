    assert_equal 65, "ZA".unpack1("C", offset: 1)
    assert_equal 65, "ZA".unpack1("C", offset: -1)
    assert_equal "01000001", "YZA".unpack1("B*", offset: 2)
    assert_nil "abc".unpack1("C", offset: 3)
    assert_raise_with_message(ArgumentError, /offset outside of string/) {
      "a".unpack1("C", offset: 2)
    }
    assert_raise_with_message(ArgumentError, /offset outside of string/) {
      "a".unpack1("C", offset: -2)
    }
    assert_nil "a".unpack1("C", offset: 1)
