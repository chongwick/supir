    t1 = Thread.new do
      Thread.current[:value] = 1
    end.join
    t2 = Thread.new do
      Thread.current["value"] = 2
    end.join

    t1[:value].should == 1
    t2[:value].should == 2
