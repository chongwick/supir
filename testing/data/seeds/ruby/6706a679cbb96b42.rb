    conv = Encoding::Converter.new("us-ascii", "utf-8", replace: "")
    conv.replacement.should == ""
