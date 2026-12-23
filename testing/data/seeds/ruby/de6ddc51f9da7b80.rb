    md = /\d+(\w)?/.match("THX1138.")
    md.match(1).should == nil
