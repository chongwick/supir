    a = [1, 2, 3]
    sub = a[1..2]
    sub.replace([:a, :b])
    a.should == [1, 2, 3]
