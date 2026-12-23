    enum = Object.new
    def enum.size; nil; end

    product = Enumerator::Product.new(1..2, enum)
    product.size.should == nil
