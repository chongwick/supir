    time_with_zone = Time.now.utc
    time_with_zone.zone.should == (time_with_zone + 1).zone

    time_with_zone = Time.now
    time_with_zone.zone.should == (time_with_zone + 1).zone
