    ec = Encoding::Converter.new("utf-8", "us-ascii")
    ec.replacement.should == "?"
    ec.replacement.encoding.should == Encoding::US_ASCII

    ec = Encoding::Converter.new("utf-8", "sjis")
    ec.replacement.should == "?"
    ec.replacement.encoding.should == Encoding::US_ASCII
