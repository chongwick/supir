    enum = Enumerator::Product.new(1..2)
    enum2 = Enumerator::Product.allocate

    -> { enum.send(:initialize_copy, enum2) }.should.raise(ArgumentError, 'uninitialized product')
