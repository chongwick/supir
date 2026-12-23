    a = Random.new(42)
    b = Random.new(42)
    a.send(:state).should == b.send(:state)
    a.should == b
