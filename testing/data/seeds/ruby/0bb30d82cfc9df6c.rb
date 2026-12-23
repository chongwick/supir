    -> { File.join("\x00x", "metadata.gz") }.should.raise(ArgumentError) { |e|
      e.message.should == 'string contains null byte'
    }
    -> { File.join("metadata.gz", "\x00x") }.should.raise(ArgumentError) { |e|
      e.message.should == 'string contains null byte'
    }
