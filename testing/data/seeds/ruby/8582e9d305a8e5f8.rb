    t = Time.now
    -> { t.localtime("3600") }.should.raise(ArgumentError)
