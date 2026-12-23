      t = Time.at(10.5)
      t.usec.should == 500000.0
      t.should_not == Time.at(10)
