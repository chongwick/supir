    x = -> { :foo }
    x2 = -> { :foo }
    (x == x2).should == false
