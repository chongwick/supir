      exc = SystemExit.new(42)
      exc.status.should == 42
      exc.message.should == "SystemExit"

      exc = SystemExit.new(true)
      exc.status.should == 0
      exc.message.should == "SystemExit"

      exc = SystemExit.new(false)
      exc.status.should == 1
      exc.message.should == "SystemExit"
