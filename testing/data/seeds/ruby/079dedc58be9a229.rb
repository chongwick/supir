    m = /(?<x>q..)?/.match("foobarbaz")

    m.byteoffset("x").should == [nil, nil]
    m.byteoffset(1).should == [nil, nil]
