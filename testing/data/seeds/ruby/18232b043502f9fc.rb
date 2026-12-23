      [Encoding::BINARY, Encoding::US_ASCII, Encoding::UTF_8, Encoding::SHIFT_JIS].each do |encoding|
        ("hello %s!".encode(encoding) % "world").encoding.should == encoding
      end
