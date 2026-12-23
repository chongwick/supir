    "  1.2".to_f.should == 1.2
    "1.2  ".to_f.should == 1.2
    " 1.2 ".to_f.should == 1.2
    "\t1.2".to_f.should == 1.2
    "\n1.2".to_f.should == 1.2
    "\v1.2".to_f.should == 1.2
    "\f1.2".to_f.should == 1.2
    "\r1.2".to_f.should == 1.2
