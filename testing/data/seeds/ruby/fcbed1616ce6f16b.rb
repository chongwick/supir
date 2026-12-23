      (1 in 2).should == false

      (1 in Float).should == false

      ([1, 2] in [2, e]).should == false

      ({k: 1} in {k: 2}).should == false
