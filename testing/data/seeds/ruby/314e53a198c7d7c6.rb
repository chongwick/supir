      "hello \nworld\n".lines(chomp: true).should == ["hello ", "world"]
      "hello \r\nworld\r\n".lines(chomp: true).should == ["hello ", "world"]
