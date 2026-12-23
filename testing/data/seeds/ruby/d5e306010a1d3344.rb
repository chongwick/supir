    enum = Enumerator::Product.new(1..2)
    enum2 = Class.new(Enumerator::Product).new(3..4)

    -> { enum.send(:initialize_copy, enum2) }.should.raise(TypeError, 'initialize_copy should take same class object')
    -> { enum2.send(:initialize_copy, enum) }.should.raise(TypeError, 'initialize_copy should take same class object')
