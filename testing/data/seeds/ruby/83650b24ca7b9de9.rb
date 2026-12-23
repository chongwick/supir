          -> {
            eval "-> (a=a) { a }.call"
          }.call.should == nil
