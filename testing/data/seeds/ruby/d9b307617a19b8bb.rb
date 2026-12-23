    value = nil
    (value && nil).should == nil
    (value && false).should == nil
    value = false
    (value && nil).should == false
    (value && false).should == false

    ("yes" && 1 && nil && true).should == nil
    ("yes" && 1 && false && true).should == false
