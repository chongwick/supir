    /\1()/.match("").should == nil
    /(?:(a)|b)\1/.match("b").should == nil
