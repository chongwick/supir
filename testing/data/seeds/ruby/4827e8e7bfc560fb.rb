      Encoding.default_internal = nil
      "abc".force_encoding("internal").encoding.should == Encoding::BINARY
