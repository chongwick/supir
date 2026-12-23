    "1__2".to_f.should == 1.0
    "1_x2".to_f.should == 1.0

    "1.2__3".to_f.should == 1.2
    "1.2_x3".to_f.should == 1.2

    "1.2e__3".to_f.should == 1.2
    "1.2e_x3".to_f.should == 1.2
