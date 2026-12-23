    t = Time.at(100) - -1.3
    t.usec.should == 300000
    t.to_i.should == 101
