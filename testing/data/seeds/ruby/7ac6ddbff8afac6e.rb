    md = /(.)(.)(\d+)(\d)/.match("THX1138.")

    md.match(0).should == 'HX1138'
    md.match(1).should == 'H'
    md.match(2).should == 'X'
    md.match(3).should == '113'
    md.match(4).should == '8'
