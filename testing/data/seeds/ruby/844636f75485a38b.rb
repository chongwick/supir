    ec = Encoding::Converter.new("EUC-JP", "ISO-8859-1")
    s = "\xa4"
    ec.primitive_convert(s, "", nil, nil, partial_input: true).should == :source_buffer_empty

    s.should == ""
