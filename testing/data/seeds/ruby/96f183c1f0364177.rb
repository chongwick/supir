    enum = (1..3).reverse_each
    enum.should.instance_of?(Enumerator)
    enum.to_a.should == [3, 2, 1]
