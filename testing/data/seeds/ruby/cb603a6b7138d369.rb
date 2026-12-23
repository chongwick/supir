    ec = Encoding::Converter.new('ascii','utf-8')
    ec.primitive_convert("a","").should == :finished
    ec.primitive_errinfo.should == [:finished, nil, nil, nil, nil]
