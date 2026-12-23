    [].pack("x*").should == ""
    [1, 2].pack("Cx*C").should == "\x01\x02"
