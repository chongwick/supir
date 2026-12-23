    t = Time.new(2007, 1, 9, 12, 0, 0, 3600)
    t.localtime("UTC")
    t.utc_offset.should == 0
