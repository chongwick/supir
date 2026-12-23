    str = "ありがとう".dup.force_encoding("utf-8")
    str.valid_encoding?.should == true
    Regexp.quote(str).encoding.should == Encoding::UTF_8
