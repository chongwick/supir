    conv = Encoding::Converter.new("us-ascii", Encoding::UTF_8)
    conv.destination_encoding.should == Encoding::UTF_8
