      exc = SystemExit.new
      exc.status.should == 0
      exc.message.should == "SystemExit"
