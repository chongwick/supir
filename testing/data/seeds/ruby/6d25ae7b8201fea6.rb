    thread = Thread.new {}
    thread.join
    thread.priority = 3
    thread.priority.should == 3
