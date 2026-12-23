    r = -0.0 % 42
    r.should == 0
    (1/r).should < 0

    r = -0.0 % Float::INFINITY
    r.should == 0
    (1/r).should < 0
