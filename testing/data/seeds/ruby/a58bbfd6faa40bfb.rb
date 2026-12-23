    conv = Encoding::Converter.new("us-ascii", "utf-8")
    conv.destination_encoding.should == Encoding::UTF_8
