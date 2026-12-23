        conv = Encoding::Converter.new("us-ascii", "utf-8", replace: nil)
        conv.replacement.should == "\u{fffd}".dup.force_encoding("utf-8")
