      r = Marshal.load(Marshal.dump(Rational(1, 3)))
      r.should == Rational(1, 3)
      r.should.frozen?
