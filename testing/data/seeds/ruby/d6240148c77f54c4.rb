    a = "hello"
    a.delete!("z").should == nil
    a.should == "hello"
