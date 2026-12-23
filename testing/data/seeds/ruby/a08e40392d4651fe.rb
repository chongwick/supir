    t = Time.now
    -> { t.getlocal("-01:00".encode("UTF-16LE")) }.should.raise(ArgumentError)
