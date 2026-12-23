    Time.new(2022, 1, 1, 0, 0, 0, 0).utc?.should == false
    Time.now.localtime(0).utc?.should == false
    Time.at(Time.now, in: 0).utc?.should == false
