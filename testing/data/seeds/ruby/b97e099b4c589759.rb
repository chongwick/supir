    t = Time.utc(2000, 1, 1)
    t = t.localtime(9*3600)
    t.inspect.should == "2000-01-01 09:00:00 +0900"
