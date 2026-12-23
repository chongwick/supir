    x = [1, 2, 3]
    x.union(x, x, x, x, [3, 4], x).should == [1, 2, 3, 4]
