    ["\t"].pack("M").should == "\t=\n"
    ["\t\n"].pack("M").should == "\t=\n\n"
    ["abc\t\nxyz"].pack("M").should == "abc\t=\n\nxyz=\n"
