      path = "dir\\file\x83\x5cname.txt".b.force_encoding(Encoding::SHIFT_JIS)
      path.valid_encoding?.should == true
      File.dirname(path).should == "dir"
