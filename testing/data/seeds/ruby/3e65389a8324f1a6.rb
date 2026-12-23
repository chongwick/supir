    t = Time.gm(2007, 1, 9, 12, 0, 0).getlocal("-01:00:01")
    t.should == Time.new(2007, 1, 9, 10, 59, 59, -3601)
    t.utc_offset.should == -3601
