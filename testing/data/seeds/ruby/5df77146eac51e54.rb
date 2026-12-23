    path = "/foo/bar".encode(Encoding::EUC_JP)
    dir, file = File.split(path)
    dir.encoding.should == Encoding::EUC_JP
    file.encoding.should == Encoding::EUC_JP
