    a = Random.new(42)
    a.should_not == 42
    a.should_not == [a]
