    p = proc { :foo }
    (p == p).should == true

    p = Proc.new { :foo }
    (p == p).should == true

    p = -> { :foo }
    (p == p).should == true
