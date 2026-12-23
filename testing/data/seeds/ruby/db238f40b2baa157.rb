          input = "still" "+chilled"
          -> {
            input << "-mutated"
          }.should complain(/literal string will be frozen in the future/)
          input.should == "still+chilled-mutated"
