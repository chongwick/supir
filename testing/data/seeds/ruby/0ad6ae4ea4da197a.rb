    "c \u{6666}".dup.force_encoding('UTF-8').bytesize.should == 5
    "c \u{6666}".bytesize.should == 5
