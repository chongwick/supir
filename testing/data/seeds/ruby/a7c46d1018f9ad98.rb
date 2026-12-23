        match_data = /(?<æ>.)(.)(?<b>\d+)(\d)/.match("THX1138.")
        match_data.byteend("æ").should == 2
