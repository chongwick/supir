        match_data = /(.)(.)(\d+)(\d)/.match("THX1138.")
        match_data.byteend(0).should == 7
        match_data.byteend(2).should == 3
