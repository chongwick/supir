    m = /(?<x>q..)?/.match("foobarbaz")

    m.offset("x").should == [nil, nil]
    m.offset(1).should == [nil, nil]
