    s = SystemExit.new 'message'
    s.status.should == 0
    s.message.should == 'message'
