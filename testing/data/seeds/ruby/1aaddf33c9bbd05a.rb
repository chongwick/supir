    enum = Object.new
    product = Enumerator::Product.new(1..2, enum)
    product.size.should == nil
