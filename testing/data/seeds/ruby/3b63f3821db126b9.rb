    ec = Encoding::Converter.new('ascii','utf-8')
    ec.last_error.should == nil
