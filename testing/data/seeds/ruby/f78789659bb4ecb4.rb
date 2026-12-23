      obj = 0.0 / 0.0
      Marshal.load("\004\bf\bnan").to_s.should == obj.to_s
