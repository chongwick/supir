    a = Random.new
    b = Random.new
    a.send(:state).should_not == b.send(:state)
    a.should_not == b
