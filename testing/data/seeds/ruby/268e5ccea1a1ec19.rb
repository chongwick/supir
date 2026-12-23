    [].fill('a').should == []
    [].fill('a', 1).should == []
    [].fill('a', 1, 2).should == [nil, 'a', 'a']
    -> { [].fill('a', 1, 2, true) }.should.raise(ArgumentError)
