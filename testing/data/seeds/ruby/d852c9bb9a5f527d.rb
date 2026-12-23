    enum = Enumerator::Product.new([1, 2], [:a, :b])
    enum.each.should.kind_of?(Enumerator)

    enum = Enumerator::Product.new([1, 2], [:a, :b])
    enum.each.to_a.should == [[1, :a], [1, :b], [2, :a], [2, :b]]
