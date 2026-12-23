    [1, 2, 3, 4].values_at(eval("(1..)")).should == [2, 3, 4]
    [1, 2, 3, 4].values_at(eval("(3...)")).should == [4]
