      obj = Struct.new("Ure1", :a, :b).new
      Marshal.load("\004\bS:\021Struct::Ure1\a:\006a0:\006b0").should == obj
      Struct.send(:remove_const, :Ure1)
