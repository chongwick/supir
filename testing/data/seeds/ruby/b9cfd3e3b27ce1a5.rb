    Random.srand 176542
    a = 20.times.map { Random.rand }
    Random.srand 176542
    b = 20.times.map { Random.rand }
    a.should == b
