    enum = Enumerator::Product.new([1, 2], [:a, :b])
    acc = []
    enum.each { |e| acc << e }
    acc.should == [[1, :a], [1, :b], [2, :a], [2, :b]]
