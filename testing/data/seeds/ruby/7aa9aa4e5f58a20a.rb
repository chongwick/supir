    p = proc { :foo }
    (p == []).should == false

    p = Proc.new { :foo }
    (p == Object.new).should == false

    p = -> { :foo }
    (p == :foo).should == false
