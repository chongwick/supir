    a = [0, 1, 2, 3, 4, 5]
    a[eval("(2..)")].should == [2, 3, 4, 5]
    a[eval("(2...)")].should == [2, 3, 4, 5]
    a[eval("(-2..)")].should == [4, 5]
    a[eval("(-2...)")].should == [4, 5]
    a[eval("(9..)")].should == nil
    a[eval("(9...)")].should == nil
    a[eval("(-9..)")].should == nil
    a[eval("(-9...)")].should == nil
