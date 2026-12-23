    a = [0, 1, 2, 3, 4, 5]
    a[eval("(nil...nil)")].should == a
    a[(...nil)].should == a
    a[eval("(nil..)")].should == a
