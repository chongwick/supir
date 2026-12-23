    p = proc { :foo }
    p2 = proc { :foo }
    (p == p2).should == false
