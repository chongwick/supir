          match_data = /(?<a>.)(.)(?<b>\d+)(\d)/u.match("TñX1138.")
          match_data.bytebegin("a").should == 1
          match_data.bytebegin("b").should == 4
