    d = Time.utc(2022, 10, 5, 13, 30)
    d.deconstruct_keys([:year, :a, :month, :b, :day]).should == { year: 2022, month: 10, day: 5 }
