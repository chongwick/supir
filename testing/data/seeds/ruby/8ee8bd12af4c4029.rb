    ec = Encoding::Converter.new("utf-8", "iso-8859-1")
    ec.primitive_convert("glark".dup.force_encoding('utf-8'), +"").should == :finished
    ec.last_error.should == nil
