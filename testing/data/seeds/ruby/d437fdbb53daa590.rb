    t = Thread.new { Thread.current.exit }
    t.value.should == nil
