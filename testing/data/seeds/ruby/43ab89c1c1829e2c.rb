    enum = Enumerator::Product.new([1, 2], [:a, :b])
    enum.each {}.should.equal?(enum)
