    enum = Enumerator::Product.new(1..2)
    enum.send(:initialize_copy, enum).should.equal?(enum)

    enum.freeze
    enum.send(:initialize_copy, enum).should.equal?(enum)
