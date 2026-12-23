    md = /\d+(\w)?/.match("THX1138.")
    md.match_length(1).should == nil
