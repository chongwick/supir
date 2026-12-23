    m = /(.)(.)(\d+)(\d)/.match("THX1138.")

    m.byteoffset(2).should == [2, 3]
    m.byteoffset(3).should == [3, 6]
    m.byteoffset(4).should == [6, 7]
