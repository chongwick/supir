    "\x00".getbyte(0).should == 0
    [0xFF].pack('C').getbyte(0).should == 255
    256.chr('utf-8').getbyte(0).should == 196
    256.chr('utf-8').getbyte(1).should == 128
