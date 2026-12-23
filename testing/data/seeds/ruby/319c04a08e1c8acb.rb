      range_end = Float::INFINITY

      (1..range_end).minmax.should == [1, range_end]
