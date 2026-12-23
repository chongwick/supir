        conv = Encoding::Converter.new("us-ascii", "utf-8", replace: nil)
        conv.replacement.encoding.should == Encoding::UTF_8
