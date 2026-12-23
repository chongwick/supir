    ec = Encoding::Converter.new('ascii','utf-8')
    ec.convert('a'.dup.force_encoding('ascii'))
    ec.last_error.should == nil
