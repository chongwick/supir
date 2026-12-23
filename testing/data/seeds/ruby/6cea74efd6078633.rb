    ary = [1, 2, 3, 4, 5]
    ary.first(0).replace([1,2])
    ary.should == [1, 2, 3, 4, 5]
    ary.first(1).replace([1,2])
    ary.should == [1, 2, 3, 4, 5]
    ary.first(6).replace([1,2])
    ary.should == [1, 2, 3, 4, 5]
