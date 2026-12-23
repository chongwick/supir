    time = Time.utc(2000, 1, 1, 12, 30, 0, 9999r/10000)

    time.usec.should == 0
    time.nsec.should == 999
