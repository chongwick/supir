        match_data = /(?<a>.)(.)(?<b>\d+)(\d)/.match("THX1138.")
        match_data.bytebegin("a").should == 1
        match_data.bytebegin("b").should == 3
