    bigs = 200.times.map { Random.new_seed }
    bigs.uniq.size.should == 200
