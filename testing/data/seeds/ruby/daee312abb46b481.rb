    d = Time.utc(2022, 10, 5, 13, 39)
    d.deconstruct_keys([:zone, :subsec]).should == { zone: "UTC", subsec: 0 }
