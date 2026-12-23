      "\r\nfoo".encode(cr_newline: true).should == "\r\rfoo"
      "\rfoo".encode(cr_newline: true).should == "\rfoo"
      "\nfoo".encode(cr_newline: true).should == "\rfoo"
