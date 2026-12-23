    conv = Encoding::Converter.new("us-ascii", "utf-8", replace: "fubar")
    conv.replacement.should == "fubar"
