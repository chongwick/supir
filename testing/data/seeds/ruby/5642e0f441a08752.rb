    s = "this is a string"
    s.slice!(/zzz/).should == nil
    s.should == "this is a string"
