    Random.srand 176542
    a = 20.times.map { Kernel.rand }
    Random.srand 176542
    b = 20.times.map { Kernel.rand }
    a.should == b
