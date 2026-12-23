    x = nil
    true && false && x = 1
    x.should == nil
