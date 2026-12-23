    executed = false
    -> {
      Thread.handle_interrupt(RuntimeError => :never) do
        Thread.pending_interrupt?.should == false

        current = Thread.current
        Thread.new {
          current.raise "interrupt"
        }.join

        Thread.pending_interrupt?.should == true
        executed = true
      end
    }.should.raise(RuntimeError, "interrupt")
    executed.should == true
    Thread.pending_interrupt?.should == false
