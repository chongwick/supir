    "".dup.force_encoding('UTF-16LE').ascii_only?.should == false
    "".encode('UTF-16BE').ascii_only?.should == false
