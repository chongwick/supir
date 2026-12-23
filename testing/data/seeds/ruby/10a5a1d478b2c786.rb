    m = /(.)(.)(\d+)(\d)/.match("THX1138.")
    m.offset(0).should == [1, 7]
