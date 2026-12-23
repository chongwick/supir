    /(.)(.)(\d+)(\d)/.match("THX1138.")[1..3].should == %w|H X 113|
    /(.)(.)(\d+)(\d)/.match("THX1138.")[3..10].should == %w|113 8|
    /(.)(.)(\d+)(\d)/.match("THX1138.")[-30..2].should == nil
    /(.)(.)(\d+)(\d)/.match("THX1138.")[3..1].should == []
