    a = +"Hello"
    a.capitalize!.should == nil
    a.should == "Hello"

    (+"").capitalize!.should == nil
    (+"H").capitalize!.should == nil
