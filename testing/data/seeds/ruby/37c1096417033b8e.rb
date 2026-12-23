    enum = Enumerator::Product.new([true, false])
    enum2 = Enumerator::Product.new([1, 2], [:a, :b])

    enum.send(:initialize_copy, enum2).should.equal?(enum)
