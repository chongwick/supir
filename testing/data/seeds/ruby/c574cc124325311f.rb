      str = "abc def".dup.force_encoding Encoding::US_ASCII
      str.encode("utf-32be").encode("ascii").should == "abc def"
