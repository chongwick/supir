    Time.new(2022, 1, 1, 0, 0, 0, "UTC").utc?.should == true
    Time.now.localtime("UTC").utc?.should == true
    Time.at(Time.now, in: 'UTC').utc?.should == true

    Time.new(2022, 1, 1, 0, 0, 0, in: "UTC").utc?.should == true
    Time.now(in: "UTC").utc?.should == true
