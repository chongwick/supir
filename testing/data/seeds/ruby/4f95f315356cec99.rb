    a = ["a"]
    a << a
    -> { File.join a }.should.raise(ArgumentError)
