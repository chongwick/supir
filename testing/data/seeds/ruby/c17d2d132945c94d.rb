    enum = Enumerator::Product.new([], [1])

    acc = []
    enum.each { |x| acc << x }
    acc.should == []

    enum = Enumerator::Product.new([1], [])

    acc = []
    enum.each { |x| acc << x }
    acc.should == []
