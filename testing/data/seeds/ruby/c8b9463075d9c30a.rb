    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    ec.primitive_convert(+"\u{9876}", +"").should == :undefined_conversion
    ec.last_error.should.instance_of?(Encoding::UndefinedConversionError)
