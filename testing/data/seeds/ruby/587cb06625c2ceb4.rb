    enum = Object.new
    def enum.size; Float::NAN; end

    product = Enumerator::Product.new(1..2, enum)
    product.size.should == nil
