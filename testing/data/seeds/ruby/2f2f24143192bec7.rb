      val = - ((1 << 93) - 1)
      (val & val).should == val

      val = - ((1 << 126) - 1)
      (val & val).should == val
