    "5+3_1i".to_c.should == Complex(5, 31)
    "5+3__1i".to_c.should == Complex(5)
    "5+3___1i".to_c.should == Complex(5)

    "12_3".to_c.should == Complex(123)
    "12__3".to_c.should == Complex(12)
    "12___3".to_c.should == Complex(12)
