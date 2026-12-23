    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    ec.primitive_convert(+"\xf1abcd", +"").should == :invalid_byte_sequence
    ec.last_error.should.instance_of?(Encoding::InvalidByteSequenceError)
