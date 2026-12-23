    "1_.2".to_f.should == 1.0
    "1._2".to_f.should == 1.0

    "1.2_e3".to_f.should == 1.2
    "1.2e_3".to_f.should == 1.2
