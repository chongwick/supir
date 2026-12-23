    s = "hello"
    s.tr_s!("l", "r").should == "hero"
    s.should == "hero"
