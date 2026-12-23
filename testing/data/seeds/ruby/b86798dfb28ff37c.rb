    q = Queue.new
    Thread.new { q << true }.join
    q << false
    q.pop.should == true
