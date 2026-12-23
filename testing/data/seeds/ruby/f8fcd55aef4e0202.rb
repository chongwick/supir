      o = Object.new
      o.instance_variable_set(:@💙, 42)
      o.instance_variable_get(:@💙).should == 42
