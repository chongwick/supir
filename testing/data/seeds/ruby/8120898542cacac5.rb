    a = Random.new(42)
    b = Random.new(42.5)
    a.seed.should == b.seed
    a.should == b
