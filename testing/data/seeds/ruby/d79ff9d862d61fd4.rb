      100.times do
        t = Thread.new { Thread.stop; Thread.current.kill }
        Thread.pass while t.status and t.status != "sleep"
        t.wakeup.should == t
        t.join.should == t
      end
