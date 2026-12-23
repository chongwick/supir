    time = Time.new(2022, 1, 1, 0, 0, 0, "+03:00")
    time.strftime("%-z").should == "+0300"
