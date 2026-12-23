    Encoding.list.reject(&:ascii_compatible?).reject(&:dummy?).each do |enc|
      path = "/foo/bar".encode(enc)
      -> {
        File.dirname(path)
      }.should.raise(Encoding::CompatibilityError)
    end
