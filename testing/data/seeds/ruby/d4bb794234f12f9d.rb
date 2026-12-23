    prng = Random.new(36788)
    prng.seed.should == prng.seed
    prng.seed.should == 36788
