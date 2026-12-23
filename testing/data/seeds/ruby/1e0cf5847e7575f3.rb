    prng = Random.new
    r = 20..30
    20.times { r.member?(prng.rand(r)).should == true }
