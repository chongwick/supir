      c = Marshal.load(Marshal.dump(Complex(4, 3)))
      c.should == Complex(4, 3)
      c.should.frozen?
