      Encoding.default_external = Encoding::SHIFT_JIS
      Encoding.find('filesystem').should == Encoding::SHIFT_JIS
