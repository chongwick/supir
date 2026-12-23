    cp = Encoding::Converter.search_convpath("ISO-8859-1", "EUC-JP", crlf_newline: true)
    cp.last.should == "crlf_newline"

    cp = Encoding::Converter.search_convpath("ASCII", "UTF-8", crlf_newline: false)
    cp.last.should_not == "crlf_newline"
