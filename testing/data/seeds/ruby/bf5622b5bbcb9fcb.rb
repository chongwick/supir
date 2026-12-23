    enum = Enumerator::Product.new([1, 2], [:a, :b])
    enum.inspect.should == "#<Enumerator::Product: [[1, 2], [:a, :b]]>"
