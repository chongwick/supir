    pattern = "file_one.ext".encode(Encoding::EUC_JP)
    Dir.glob(pattern).first.encoding.should == Encoding::EUC_JP
