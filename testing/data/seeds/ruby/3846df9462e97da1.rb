    s = "\x61"
    s.ascii_only?.should == true
    s.encoding.should == Encoding::US_ASCII
