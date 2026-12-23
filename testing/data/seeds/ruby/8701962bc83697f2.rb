    ec = Encoding::Converter.new("utf-8", "us-ascii", :invalid => :replace, :undef => :replace)
    ec.replacement = "!"
    dest = +""
    status = ec.primitive_convert(+"中文123", dest)

    status.should == :finished
    dest.should == "!!123"
