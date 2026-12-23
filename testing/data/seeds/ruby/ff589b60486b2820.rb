    s = "\u{4076}\u{619}"
    s.ascii_only?.should == false
    s.encoding.should == Encoding::UTF_8
