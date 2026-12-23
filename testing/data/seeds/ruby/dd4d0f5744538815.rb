    p = proc { :bar }
    p2 = proc { :foo }
    (p == p2).should == false
