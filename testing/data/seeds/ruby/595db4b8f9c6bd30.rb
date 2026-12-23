    p = proc { :foo }
    (p == p.dup).should == true

    p = Proc.new { :foo }
    (p == p.dup).should == true

    p = -> { :foo }
    (p == p.dup).should == true
