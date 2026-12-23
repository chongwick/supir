    time = Time.utc(2022)
    time.strftime("%-z").should == "-0000"

    time = Time.gm(2022)
    time.strftime("%-z").should == "-0000"

    time = Time.new(2022, 1, 1, 0, 0, 0, "Z")
    time.strftime("%-z").should == "-0000"

    time = Time.new(2022, 1, 1, 0, 0, 0, "-00:00")
    time.strftime("%-z").should == "-0000"

    time = Time.new(2022, 1, 1, 0, 0, 0, "+03:00").utc
    time.strftime("%-z").should == "-0000"
