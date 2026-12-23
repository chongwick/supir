    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    -> { ec.convert("\xf1abcd") }.should.raise(Encoding::InvalidByteSequenceError)
    ec.primitive_errinfo.should ==
      [:invalid_byte_sequence, "UTF-8", "ISO-8859-1", "\xF1", "a"]
