    test_mod = nil
    m = Module.new do |mod|
      mod.should_not == nil
      self.should == mod
      test_mod = mod
      mod.is_a?(Module).should == true
      Object.new # trying to return something
    end
    test_mod.should == m
