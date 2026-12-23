    ec = Encoding::Converter.new('ascii','utf-8')
    ec.primitive_errinfo.should == [:source_buffer_empty, nil, nil, nil, nil]
