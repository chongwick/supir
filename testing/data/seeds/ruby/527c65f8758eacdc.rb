    Time.new(2022, 1, 1, 0, 0, 0, "Z").utc?.should == true
    Time.now.localtime("Z").utc?.should == true
    Time.at(Time.now, in: 'Z').utc?.should == true

    Time.new(2022, 1, 1, 0, 0, 0, in: "Z").utc?.should == true
    Time.now(in: "Z").utc?.should == true
