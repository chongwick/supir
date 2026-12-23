    source = "fée"

    iso_symbol = source.dup.force_encoding(Encoding::ISO_8859_1).to_sym
    iso_symbol.encoding.should == Encoding::ISO_8859_1
    binary_symbol = source.dup.force_encoding(Encoding::BINARY).to_sym
    binary_symbol.encoding.should == Encoding::BINARY
