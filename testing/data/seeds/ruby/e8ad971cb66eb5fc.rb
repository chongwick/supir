    f = Exception.new("foo")
    -> { /foo/.match(f)[0] }.should.raise(TypeError)
