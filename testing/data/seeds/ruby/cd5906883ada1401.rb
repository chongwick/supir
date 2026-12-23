    t = Time.at(100) + -1.3
    t.usec.should == 699999
    t.to_i.should == 98
