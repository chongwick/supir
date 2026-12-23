    Encoding.list.reject(&:ascii_compatible?).reject(&:dummy?).each do |enc|
      path = "/foo/bar".encode(enc)

      -> {
        File.basename(path)
      }.should.raise(Encoding::CompatibilityError)
    end
