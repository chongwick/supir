      proc = :foobar.to_proc
      proc.to_s.encoding.should == Encoding::BINARY
