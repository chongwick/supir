    [" "].pack("M").should == " =\n"
    [" \n"].pack("M").should == " =\n\n"
    ["abc \nxyz"].pack("M").should == "abc =\n\nxyz=\n"
