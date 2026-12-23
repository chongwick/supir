          str = "hello"
          str.each_byte.size.should == str.bytesize
          str = "ola"
          str.each_byte.size.should == str.bytesize
          str = "\303\207\342\210\202\303\251\306\222g"
          str.each_byte.size.should == str.bytesize
