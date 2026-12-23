      obj = Struct.new("Thick").new
      obj.instance_variable_set(:@foo, 5)
      reloaded = Marshal.load("\004\bIS:\022Struct::Thick\000\006:\t@fooi\n")
      reloaded.should == obj
      reloaded.instance_variable_get(:@foo).should == 5
      Struct.send(:remove_const, :Thick)
