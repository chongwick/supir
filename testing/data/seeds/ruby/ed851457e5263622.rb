      a = [1]
      a << a
      ret = []
      Marshal.load(Marshal.dump(a), proc { |arg| ret << arg.inspect; arg })
      ret[0].should == 1.inspect
      ret[1].should == a.inspect
      ret.size.should == 2
