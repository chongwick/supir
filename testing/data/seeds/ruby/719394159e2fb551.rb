    a = "hello"
    a[0, 2] = ""
    a.should == "llo"
