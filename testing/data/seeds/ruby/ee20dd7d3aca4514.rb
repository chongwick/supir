    t = Time.utc(2000, 1, 1, 0, 0, 0, 123456)
    t = t.localtime(9*3600)
    t.inspect.should == "2000-01-01 09:00:00.123456 +0900"
