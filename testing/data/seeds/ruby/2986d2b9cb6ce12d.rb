        (1..3).reverse_each.size.should == 3
        (1...3).reverse_each.size.should == 2

        (1..3.3).reverse_each.size.should == 3
        (1...3.3).reverse_each.size.should == 3
