      (1 in 1).should == true

      (1 in Integer).should == true

      e = nil
      ([1, 2] in [1, e]).should == true
      e.should == 2

      k = nil
      ({k: 1} in {k:}).should == true
      k.should == 1
