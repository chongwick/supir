      range = Time.at(1_700_000_000)...Time.at(1_700_000_000)
      range.include?(Time.at(1_700_000_000)).should == false
