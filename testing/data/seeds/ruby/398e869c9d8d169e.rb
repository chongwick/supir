    p = -> { :foo }
    p2 = proc { :foo }
    (p == p2).should == false

    x = proc { :bar }
    x2 = -> { :bar }
    (x == x2).should == false
