    ec = Encoding::Converter.new('ascii','utf-8')
    ec.convert("a".force_encoding('ascii')).should == "a".force_encoding('utf-8')
    ec.primitive_errinfo.should == [:source_buffer_empty, nil, nil, nil, nil]
