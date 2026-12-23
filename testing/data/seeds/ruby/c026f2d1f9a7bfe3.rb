    cp = Encoding::Converter.new('ASCII', 'UTF-8').convpath
    cp.should == [[Encoding::US_ASCII, Encoding::UTF_8]]
