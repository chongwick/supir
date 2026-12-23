    ec = Encoding::Converter.new("ISo-8859-1", "EUC-JP", crlf_newline: true)
    ec.convpath.last.should == "crlf_newline"

    ec = Encoding::Converter.new("ASCII", "UTF-8", crlf_newline: false)
    ec.convpath.last.should_not == "crlf_newline"
