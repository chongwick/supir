    ec = Encoding::Converter.new("utf-8", "us-ascii")
    ec.replacement = "?!?" * 9999
    ec.replacement.should == "?!?" * 9999
