    enum = Object.new
    def enum.size; :symbol; end

    product = Enumerator::Product.new(1..2, enum)
    product.size.should == nil
