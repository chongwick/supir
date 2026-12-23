    s = SystemExit.new 10, 'message'
    s.status.should == 10
    s.message.should == 'message'
