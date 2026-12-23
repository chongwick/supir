    ec = Encoding::Converter.new("sjis", "euc-jp")
    assert_equal(nil, ec.last_error)
    assert_equal(:incomplete_input, ec.primitive_convert("fo\x81", "", nil, nil))
    assert_kind_of(Encoding::InvalidByteSequenceError, ec.last_error)
