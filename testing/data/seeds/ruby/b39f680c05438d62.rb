          -> {
            eval "proc { |a=a| a }.call"
          }.call.should == nil
