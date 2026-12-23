    value = nil
    (value and nil).should == nil
    (value and false).should == nil
    value = false
    (value and nil).should == false
    (value and false).should == false

    ("yes" and 1 and nil and true).should == nil
    ("yes" and 1 and false and true).should == false
