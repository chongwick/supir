        match_data = /something is( not)? (right)/.match("something is right")
        match_data.byteend(1).should == nil
