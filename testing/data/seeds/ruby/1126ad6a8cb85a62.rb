    cp = Encoding::Converter.search_convpath('ascii','Big5')
    cp.should == [
      [Encoding::US_ASCII, Encoding::UTF_8],
      [Encoding::UTF_8, Encoding::Big5]
    ]
