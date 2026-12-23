    path = "foo/bar".encode(Encoding::EUC_JP)
    File.dirname(path).encoding.should == Encoding::EUC_JP
