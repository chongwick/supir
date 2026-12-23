    cp = Encoding::Converter.new('ascii','Big5').convpath
    cp.should == [
      [Encoding::US_ASCII, Encoding::UTF_8],
      [Encoding::UTF_8, Encoding::Big5]
    ]
