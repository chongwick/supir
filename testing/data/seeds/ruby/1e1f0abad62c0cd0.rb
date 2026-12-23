    product = Enumerator::Product.new(1..2, 1..3, 1..4)
    product.size.should == 24 # 2 * 3 * 4
