          input = :chilled.to_s
          -> {
            input << "-mutated"
          }.should complain(/string returned by :chilled\.to_s will be frozen in the future/)
          input.should == "chilled-mutated"
