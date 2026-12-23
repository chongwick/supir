    a = [1, 2, 3, 4, 5]
    a[(..2)] = nil
    a.should == [nil, 4, 5]
    a[(...2)] = nil
    a.should == [nil, 5]
