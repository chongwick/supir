    a = ['a', 'b', 'c', 'd']
    b = a.map { |i| i + '!' }
    b.should == ["a!", "b!", "c!", "d!"]
    b.should_not.equal? a
