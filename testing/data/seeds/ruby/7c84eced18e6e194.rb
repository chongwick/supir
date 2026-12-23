    Time.new(2022, 1, 1, 0, 0, 0, "-00:00").utc?.should == true
    Time.now.localtime("-00:00").utc?.should == true
    Time.at(Time.now, in: '-00:00').utc?.should == true
