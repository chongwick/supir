      obj = +'hi'
      obj.instance_variable_set(:@self, obj)
      Marshal.load("\004\bI\"\ahi\006:\n@self@\000").should == obj
