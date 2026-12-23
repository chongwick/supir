    t = Time.utc(2000, 1, 15, 20, 1, 1, 203).localtime

    t.send(:_dump).should == "\364\001\031\200\313\000\020\004"
