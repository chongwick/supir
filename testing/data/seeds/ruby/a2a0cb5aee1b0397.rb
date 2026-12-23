          input = "chilled".clone
          -> {
            input << "-mutated"
          }.should complain(/literal string will be frozen in the future/)
          input.should == "chilled-mutated"
