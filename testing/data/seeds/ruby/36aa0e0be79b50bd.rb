      match_data = /(?<a>.)(.)(?<b>\d+)(\d)/.match("THX1138.")
      match_data.begin("a").should == 1
      match_data.begin("b").should == 3
