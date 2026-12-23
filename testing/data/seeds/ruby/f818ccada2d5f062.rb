        match_data = /(?<a>.)(.)(?<b>\d+)(\d)/.match("TñX1138.")
        match_data.byteend("a").should == 3
        match_data.byteend("b").should == 7
