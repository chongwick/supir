          (1.1..3).reverse_each.size.should == 2
          (1.1..3.3).reverse_each.size.should == 3
          (1.1..nil).reverse_each.size.should == Float::INFINITY
          (nil..3.3).reverse_each.size.should == Float::INFINITY
          (nil..nil).reverse_each.size.should == nil
