    "".bytesize.should == 0
    "".dup.force_encoding('ASCII').bytesize.should == 0
    "".dup.force_encoding('UTF-8').bytesize.should == 0
