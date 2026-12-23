      'Infinity'.to_c.should == Complex(0, 1)
      '-Infinity'.to_c.should == Complex(0, -1)
      'Insecure'.to_c.should == Complex(0, 1)
      '-Insecure'.to_c.should == Complex(0, -1)
