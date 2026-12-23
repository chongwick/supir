      exc = SystemExit.new(42, "message")
      exc.status.should == 42
      exc.message.should == "message"

      exc = SystemExit.new(true, "message")
      exc.status.should == 0
      exc.message.should == "message"

      exc = SystemExit.new(false, "message")
      exc.status.should == 1
      exc.message.should == "message"
