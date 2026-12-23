    ignore_deadlock = Thread.ignore_deadlock
    Thread.ignore_deadlock = true
    begin
      Thread.ignore_deadlock.should == true
    ensure
      Thread.ignore_deadlock = ignore_deadlock
    end
