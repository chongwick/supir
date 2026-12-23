    path = "foo.bar".encode(Encoding::EUC_JP)
    File.extname(path).encoding.should == Encoding::EUC_JP
