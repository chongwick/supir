    "a\x00\x0f".unpack('Zxc').should == ['a', 15]
    "a\x00\x0f".unpack('Zcc').should == ['a', 0, 15]
