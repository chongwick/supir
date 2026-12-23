    enum = (1..3).each
    enum.should.instance_of?(Enumerator)
    enum.to_a.should == [1, 2, 3]
