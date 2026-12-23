    md = /(.)(.)(\d+)(\d)/.match("THX1138.")

    md.match_length(0).should == 6
    md.match_length(1).should == 1
    md.match_length(2).should == 1
    md.match_length(3).should == 3
    md.match_length(4).should == 1
