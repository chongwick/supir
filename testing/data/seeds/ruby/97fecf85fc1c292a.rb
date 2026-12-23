    ints = 200.times.map { Random.rand(55) }
    ints.max.should < 55
