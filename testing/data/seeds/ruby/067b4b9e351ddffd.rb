        match_data = /(?<a>.)(.)(?<a>\d+)(\d)/.match("THX1138.")
        match_data.bytebegin("a").should == 3
