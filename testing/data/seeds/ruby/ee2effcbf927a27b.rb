    ec = Encoding::Converter.new("EUC-JP", "ISO-8859-1")
    ec.primitive_convert(+"\xa4", +"", nil, 10).should == :incomplete_input
    ec.last_error.should.instance_of?(Encoding::InvalidByteSequenceError)
