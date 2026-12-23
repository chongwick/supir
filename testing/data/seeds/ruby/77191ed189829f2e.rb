      match_data = /(.)(.)(\d+)(\d)/.match("THX1138.")
      match_data.begin(0).should == 1
      match_data.begin(2).should == 2
