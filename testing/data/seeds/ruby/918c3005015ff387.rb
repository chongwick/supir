      ENV["HOME"] = "non-absolute"
      -> { File.expand_path("~") }.should.raise(ArgumentError, 'non-absolute home')
