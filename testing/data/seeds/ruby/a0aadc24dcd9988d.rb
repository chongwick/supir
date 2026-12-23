    pattern1 = "file_one.ext".encode(Encoding::EUC_JP)
    pattern2 = "file_two.ext".encode(Encoding::EUC_JP)
    results = Dir[pattern1, pattern2]
    results.map(&:encoding).should == [Encoding::EUC_JP, Encoding::EUC_JP]
