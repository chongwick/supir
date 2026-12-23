    "z".succ.should == "aa"
    "Z".succ.should == "AA"
    "9".succ.should == "10"

    "zz".succ.should == "aaa"
    "ZZ".succ.should == "AAA"
    "99".succ.should == "100"

    "9Z99z99Z".succ.should == "10A00a00A"

    "ZZZ9999".succ.should == "AAAA0000"
    "/[]9999".succ.should == "/[]10000"
    "/[]ZZZ9999".succ.should == "/[]AAAA0000"
    "Z/[]ZZZ9999".succ.should == "AA/[]AAA0000"

    # non-alphanumeric cases
    "\xFF".succ.should == "\x01\x00"
    "\xFF\xFF".succ.should == "\x01\x00\x00"
