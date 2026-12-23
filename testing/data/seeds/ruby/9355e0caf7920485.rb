    s = "\u{40}"
    s.ascii_only?.should == true
    s.encoding.should == Encoding::US_ASCII
