      ENV["HOME"] = ""
      -> { File.expand_path("~") }.should.raise(ArgumentError)
