        match_data = /(?<a>.)(.)(?<b>\d+)(\d)/.match("THX1138.")
        match_data.byteend("a").should == 2
        match_data.byteend("b").should == 6
