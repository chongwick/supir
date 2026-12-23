    "hello!".partition(/(.l)(.o)/)
    $1.should == "el"
    $2.should == "lo"
