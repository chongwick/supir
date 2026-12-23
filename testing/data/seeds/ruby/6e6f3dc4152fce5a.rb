          match_data = /(.)(.)(\d+)(\d)/u.match("TñX1138.")
          match_data.byteend(0).should == 8
          match_data.byteend(2).should == 4
