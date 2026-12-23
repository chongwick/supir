    a = [1, 2, 3, 4, 5]
    a[eval("(-3..)")] = nil
    a.should == [1, 2, nil]
