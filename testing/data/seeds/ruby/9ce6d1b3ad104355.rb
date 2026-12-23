          s = "\xDF".dup.force_encoding(Encoding::UTF_8)
          s.valid_encoding?.should == false
          s.each_codepoint.size.should == 1
