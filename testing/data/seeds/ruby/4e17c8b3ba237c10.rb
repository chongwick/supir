    a = [1, 2, 3, 4, 5]
    b = ['a', 'b', 'c']
    a.replace(b).should.equal?(a)
    a.should == b
    a.should_not.equal?(b)

    a.replace([4] * 10)
    a.should == [4] * 10

    a.replace([])
    a.should == []
