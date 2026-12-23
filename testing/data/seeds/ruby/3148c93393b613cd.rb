    t = Time.now
    -> { t.localtime("-01:00".encode("UTF-16LE")) }.should.raise(ArgumentError)
