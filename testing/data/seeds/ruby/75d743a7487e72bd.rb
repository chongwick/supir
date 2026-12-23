    t = Thread.new {}
    t.join
    t.backtrace.should == nil
