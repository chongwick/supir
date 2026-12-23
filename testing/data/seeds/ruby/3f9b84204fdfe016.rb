      source_object = Regexp.new("a".encode("utf-32le"))
      regexp = Marshal.load(Marshal.dump(source_object))

      regexp.encoding.should == Encoding::UTF_32LE
      regexp.source.should == "a".encode("utf-32le")
