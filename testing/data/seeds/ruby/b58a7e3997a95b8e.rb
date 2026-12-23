    a = ['a', nil, 'b', false, 'c']
    a.compact!.should.equal?(a)
    a.should == ["a", "b", false, "c"]
    a = [nil, 'a', 'b', false, 'c']
    a.compact!.should.equal?(a)
    a.should == ["a", "b", false, "c"]
    a = ['a', 'b', false, 'c', nil]
    a.compact!.should.equal?(a)
    a.should == ["a", "b", false, "c"]
