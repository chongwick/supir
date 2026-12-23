          input = :chilled.to_s.clone
          -> {
            input << "-mutated"
          }.should complain(/string returned by :chilled\.to_s will be frozen in the future/)
          input.should == "chilled-mutated"
