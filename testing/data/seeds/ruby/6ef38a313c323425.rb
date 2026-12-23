    q = Queue.new([1, 2, 3])
    q.size.should == 3
    q.should_not.empty?
    q.pop.should == 1
    q.pop.should == 2
    q.pop.should == 3
    q.should.empty?
