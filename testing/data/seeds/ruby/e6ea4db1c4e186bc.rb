      match_data = /(.)(.)(\d+)(\d)/.match("TñX1138.")
      match_data.end(0).should == 7
      match_data.end(2).should == 3
