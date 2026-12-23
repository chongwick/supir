    conv = Encoding::Converter.new("us-ascii", "utf-8")
    conv.source_encoding.should == Encoding::US_ASCII
