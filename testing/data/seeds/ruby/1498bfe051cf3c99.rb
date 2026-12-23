    ''.b.casecmp('').should == 0
    ''.b.casecmp(''.encode("UTF-32LE")).should == 0
