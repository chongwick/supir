    conv = Encoding::Converter.new(Encoding::US_ASCII, "utf-8")
    conv.source_encoding.should == Encoding::US_ASCII
