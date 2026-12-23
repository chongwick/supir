        conv = Encoding::Converter.new("us-ascii", "binary", replace: nil)
        conv.replacement.encoding.should == Encoding::US_ASCII
