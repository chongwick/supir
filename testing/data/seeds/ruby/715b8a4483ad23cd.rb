    first = Random.new
    second = Random.new
    (0..20).map { first.rand }.should_not == (0..20).map { second.rand }
