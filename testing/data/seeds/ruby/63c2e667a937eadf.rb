    enum = Enumerator::Product.new([true, false])
    enum2 = Enumerator::Product.new([1, 2], [:a, :b])

    enum.send(:initialize_copy, enum2)
    enum.each.to_a.should == [[1, :a], [1, :b], [2, :a], [2, :b]]
