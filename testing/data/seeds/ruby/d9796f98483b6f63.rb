    enum = Object.new
    def enum.size; Float::INFINITY; end

    product = Enumerator::Product.new(1..2, enum)
    product.size.should == Float::INFINITY
