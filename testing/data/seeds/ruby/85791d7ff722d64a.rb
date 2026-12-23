    ec = Encoding::Converter.new("UTF-8", "US-ASCII")
    ec.primitive_convert("\u{3042}", "")
    err = ec.last_error
    assert_kind_of(Encoding::UndefinedConversionError, err)
    assert_equal("\u{3042}", err.error_char)
