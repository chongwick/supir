    s = SystemExit.new 1
    s.status.should == 1
    s.message.should == 'SystemExit'
