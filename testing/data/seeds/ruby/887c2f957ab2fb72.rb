          str = "hello"
          str.each_codepoint.size.should == str.size
          str = "ola"
          str.each_codepoint.size.should == str.size
          str = "\303\207\342\210\202\303\251\306\222g"
          str.each_codepoint.size.should == str.size
