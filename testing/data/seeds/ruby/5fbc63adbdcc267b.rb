    m = /(.)(.)(\d+)(\d)/.match("THX1138.")

    m.offset(2).should == [2, 3]
    m.offset(3).should == [3, 6]
    m.offset(4).should == [6, 7]
