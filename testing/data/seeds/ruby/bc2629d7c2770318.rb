    "ruby".encode("UTF-8").slice(0).encoding.should == Encoding::UTF_8
    "ruby".encode("US-ASCII").slice(0).encoding.should == Encoding::US_ASCII
    "ruby".encode("Windows-1251").slice(0).encoding.should == Encoding::Windows_1251
