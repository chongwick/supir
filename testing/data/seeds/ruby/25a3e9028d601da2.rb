    t = Time.new(2007, 1, 9, 12, 0, 0, 3600)
    t.localtime("B")
    t.utc_offset.should == 3600 * 2
