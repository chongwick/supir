    "1-2i\0".to_c.should == Complex(1, -2)
    "1\0-2i".to_c.should == Complex(1, 0)
    "\01-2i".to_c.should == Complex(0, 0)
