    Encoding.list.select(&:ascii_compatible?).each do |enc|
      File.dirname("/foo/bar".encode(enc)).should == "/foo".encode(enc)
    end
