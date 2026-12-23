      ret = defined?([Object, Array])
      ret.should == "expression"
      ret.frozen?.should == true
