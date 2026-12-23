    t = Thread.new { 1; }
    t.join
    Thread.list.should_not.include?(t)
