    time = Time.gm(2022)

    time.strftime("%z").should == "+0000"
    time.strftime("%-z").should == "-0000"
    time.strftime("%-:z").should == "-00:00"
    time.strftime("%-::z").should == "-00:00:00"
