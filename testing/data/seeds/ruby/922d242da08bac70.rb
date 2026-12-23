    ec = Encoding::Converter.new("sjis", "euc-jp")
    assert_equal("fo", ec.convert("fo\x81"))
    assert_raise(Encoding::InvalidByteSequenceError) { ec.finish }
    assert_kind_of(Encoding::InvalidByteSequenceError, ec.last_error)
