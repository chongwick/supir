    -> {
      File.ftype("/#{$$}#{Time.now.to_f}")
    }.should.raise(Errno::ENOENT)
