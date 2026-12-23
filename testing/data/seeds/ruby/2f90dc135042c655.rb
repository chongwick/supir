    a = [6, 3, 4, 2, 1]
    a.reverse!.should.equal?(a)
    a.should == [1, 2, 4, 3, 6]
    [].reverse!.should == []
