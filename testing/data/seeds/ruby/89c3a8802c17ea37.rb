      match_data = /(?<a>.)(.)(?<b>\d+)(\d)/.match("THX1138.")
      match_data.end("a").should == 2
      match_data.end("b").should == 6
