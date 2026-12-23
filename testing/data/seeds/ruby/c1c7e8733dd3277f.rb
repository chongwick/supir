    Time.now.utc.zone.should == "UTC"
    Time.now.gmtime.zone.should == "UTC"
    Time.now.getgm.zone.should == "UTC"
    Time.now.getutc.zone.should == "UTC"
    Time.utc(2022).zone.should == "UTC"
    Time.new(2022, 1, 1, 0, 0, 0, "UTC").zone.should == "UTC"
    Time.new(2022, 1, 1, 0, 0, 0, "Z").zone.should == "UTC"
    Time.now.localtime("UTC").zone.should == "UTC"
    Time.now.localtime("Z").zone.should == "UTC"
    Time.at(Time.now, in: 'UTC').zone.should == "UTC"
    Time.at(Time.now, in: 'Z').zone.should == "UTC"

    Time.new(2022, 1, 1, 0, 0, 0, "-00:00").zone.should == "UTC"
    Time.now.localtime("-00:00").zone.should == "UTC"
    Time.at(Time.now, in: '-00:00').zone.should == "UTC"

    Time.new(2022, 1, 1, 0, 0, 0, in: "UTC").zone.should == "UTC"
    Time.new(2022, 1, 1, 0, 0, 0, in: "Z").zone.should == "UTC"

    Time.now(in: 'UTC').zone.should == "UTC"
    Time.now(in: 'Z').zone.should == "UTC"

    Time.at(Time.now, in: 'UTC').zone.should == "UTC"
    Time.at(Time.now, in: 'Z').zone.should == "UTC"
