      ret = defined?(puts)
      ret.should == "method"
      ret.frozen?.should == true
