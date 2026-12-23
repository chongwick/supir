        conv = Encoding::Converter.new("us-ascii", "binary", replace: nil)
        conv.replacement.should == "?"
