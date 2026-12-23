    p = -> { :foo }
    p2 = -> { :bar }
    (p == p2).should == false
