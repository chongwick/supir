      "\r\nfoo".encode(crlf_newline: true).should == "\r\r\nfoo"
      "\rfoo".encode(crlf_newline: true).should == "\rfoo"
      "\nfoo".encode(crlf_newline: true).should == "\r\nfoo"
