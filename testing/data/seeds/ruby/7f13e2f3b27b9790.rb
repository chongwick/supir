    Encoding.list.select(&:ascii_compatible?).each do |enc|
      File.basename("/foo/bar".encode(enc)).should == "bar".encode(enc)
    end
