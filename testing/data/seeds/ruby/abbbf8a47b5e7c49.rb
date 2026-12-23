      "\r\nfoo".encode(universal_newline: true).should == "\nfoo"
      "\rfoo".encode(universal_newline: true).should == "\nfoo"
      "\nfoo".encode(universal_newline: true).should == "\nfoo"
