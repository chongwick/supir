    a = [1, 2, 3, 4, 5]
    a[eval("(2..)")] = nil
    a.should == [1, 2, nil]
