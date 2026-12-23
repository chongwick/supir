    utf8 = "あ"
    ascii = "a"
    concat = utf8 + ascii

    concat.encoding.should == Encoding::UTF_8
    concat.bytesize.should == 4

    concat.length.should == 2
    concat.force_encoding(Encoding::ASCII_8BIT)
    concat.length.should == 4
