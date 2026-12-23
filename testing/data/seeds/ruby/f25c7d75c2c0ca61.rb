      time_utc = Time.new(2000, 1, 1, 0, 0, 0, 0)
      time_brt = Time.new(1999, 12, 31, 23, 0, 0, '-03:00')
      (time_brt <=> time_utc).should == 1
