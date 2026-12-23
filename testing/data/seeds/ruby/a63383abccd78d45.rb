    "foo".encode("ISO-8859-1").dump.encoding.should == Encoding::ISO_8859_1
    "foo".encode('windows-1251').dump.encoding.should == Encoding::Windows_1251
    1.chr.dump.encoding.should == Encoding::US_ASCII
