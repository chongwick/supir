    [1, 2, 3, 4].values_at((..2)).should == [1, 2, 3]
    [1, 2, 3, 4].values_at((...2)).should == [1, 2]
