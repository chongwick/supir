      Hash.new(5, capacity: 42).default.should == 5
      Hash.new(capacity: 42).default.should == nil
      (Hash.new(capacity: 42) { 1 }).default_proc.should_not == nil
