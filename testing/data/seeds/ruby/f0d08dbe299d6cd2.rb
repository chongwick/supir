    d = Time.utc(2022, 10, 5, 13, 30)
    res = { year: 2022, month: 10, day: 5, yday: 278, wday: 3, hour: 13,
            min: 30, sec: 0, subsec: 0, dst: false, zone: "UTC" }
    d.deconstruct_keys(nil).should == res
