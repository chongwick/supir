    "+_1".to_f.should == 0.0
    "-_1".to_f.should == 0.0
    "+a1".to_f.should == 0.0

    "1.1e+_1".to_f.should == 1.1
    "1.1e-_1".to_f.should == 1.1
    "1.1e-a1".to_f.should == 1.1
