    a = "hello"
    a[5, 0] = "bob"
    a.should == "hellobob"
