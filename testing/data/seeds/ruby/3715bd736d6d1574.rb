    a = [1, 2, 3]
    a.send(:initialize).should.equal?(a)
    a.should_not == [1, 2, 3]
