    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    ec.primitive_convert("\xf1abcd","").should == :invalid_byte_sequence
    ec.primitive_convert("glark".force_encoding('utf-8'),"").should == :finished
    ec.primitive_errinfo.should == [:finished, nil, nil, nil, nil]
