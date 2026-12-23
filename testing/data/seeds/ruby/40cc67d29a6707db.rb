    cp = Encoding::Converter.search_convpath('ASCII', 'UTF-8')
    cp.should == [[Encoding::US_ASCII, Encoding::UTF_8]]
