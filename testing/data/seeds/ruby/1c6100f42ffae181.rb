      range = Time.at(1_700_000_000)..Time.at(1_700_000_000 + 6)
      range.include?(Object.new).should == false
