    m = /(.)(.)(\d+)(\d)/.match("THX1138.")
    m.byteoffset(0).should == [1, 7]
