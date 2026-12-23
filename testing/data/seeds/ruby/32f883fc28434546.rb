    locations1 = caller(0)
    locations2 = caller(2..4)
    locations1[2..4].should == locations2
