    prng = Random.new
    ints = 20.times.map { prng.rand(5) }
    ints.min.should >= 0
