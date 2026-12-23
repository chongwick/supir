        match_data = /(.)(.)(\d+)(\d)/u.match("TñX1138.")
        match_data.end(0).should == 7
        match_data.end(2).should == 3
