    t = Time.now
    -> { t.getlocal("3600") }.should.raise(ArgumentError)
