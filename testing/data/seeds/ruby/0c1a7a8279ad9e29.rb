      match_data = /something is( not)? (right)/.match("something is right")
      match_data.end(1).should == nil
