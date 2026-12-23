      exc = SystemExit.new("message")
      exc.status.should == 0
      exc.message.should == "message"
