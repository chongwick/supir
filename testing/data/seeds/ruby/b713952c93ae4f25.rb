    a = "hello"
    a.slice!('zzz').should == nil
    a.should == "hello"
