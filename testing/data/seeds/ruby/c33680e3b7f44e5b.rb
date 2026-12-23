    enum = Enumerator::Product.new(1..2)
    enum2 = Enumerator::Product.new(3..4)

    -> { enum.freeze.send(:initialize_copy, enum2) }.should.raise(FrozenError)
