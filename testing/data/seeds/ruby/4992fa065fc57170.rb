    str = "微軟\xDF\xDE正黑體".force_encoding(Encoding::UTF_8)

    str.valid_encoding?.should == false

    str.reverse.should == "體黑正\xDE\xDF軟微"
