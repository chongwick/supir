    str = /(.)(.)(\d+)(\d)/.match("THX1138.").string
    str.should == "THX1138."
