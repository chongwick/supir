      (Complex(20, 40) / 0.0).real.infinite?.should == 1
      (Complex(20, 40) / 0.0).imag.infinite?.should == 1
      (Complex(-20, 40) / 0.0).real.infinite?.should == -1
      (Complex(-20, 40) / 0.0).imag.infinite?.should == 1
