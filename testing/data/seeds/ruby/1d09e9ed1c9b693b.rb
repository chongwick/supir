        range = (Time.at(1_700_000_000 + 10)..)
        range.include?(Time.at(1_700_000_000)).should == false
