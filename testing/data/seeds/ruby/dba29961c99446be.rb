    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    ec.primitive_convert(+"\xf1abcd", +"").should == :invalid_byte_sequence
    ec.primitive_convert("glark".dup.force_encoding('utf-8'), +"").should == :finished
    ec.last_error.should == nil
