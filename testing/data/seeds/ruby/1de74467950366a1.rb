      Encoding.default_external = Encoding::UTF_16BE
      -> { File.expand_path("./a") }.should.raise(Encoding::CompatibilityError)
