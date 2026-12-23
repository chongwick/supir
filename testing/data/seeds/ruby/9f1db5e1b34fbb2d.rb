    enum = Enumerator::Product.new([1, 2], [:a, :b])

    acc = []
    enum.each { |x, y| acc << x }
    acc.should == [1, 1, 2, 2]

    acc = []
    enum.each { |x, y| acc << y }
    acc.should == [:a, :b, :a, :b]

    acc = []
    enum.each { |x, y, z| acc << z }
    acc.should == [nil, nil, nil, nil]
