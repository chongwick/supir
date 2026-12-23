        str = "hello".encode(Encoding::US_ASCII).tr!("e" => "é")
        str.should == "héllo"
        str.encoding.should == Encoding::UTF_8
