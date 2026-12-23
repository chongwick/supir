      string = +"test"
      buffer = IO::Buffer.for(string, &:freeze)

      buffer.null?.should == true
      (string << "!").should == "test!"
