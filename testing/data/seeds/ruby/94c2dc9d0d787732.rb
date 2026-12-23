    "こんにちは".bytesplice(0...-100, "xxx").should == "xxxこんにちは"
    "こんにちは".bytesplice(3...-100, "xxx").should == "こxxxんにちは"
    "こんにちは".bytesplice(-15...-100, "xxx").should == "xxxこんにちは"
