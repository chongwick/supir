    ec = Encoding::Converter.new("us-ascii", "utf-8")
    ec.replacement.should == "\u{fffd}".dup.force_encoding('utf-8')
    ec.replacement.encoding.should == Encoding::UTF_8
