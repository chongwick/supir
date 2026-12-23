    0x10000.chr('utf-8').dump.should == '"\u{10000}"'
    0x10FFFF.chr('utf-8').dump.should == '"\u{10FFFF}"'
