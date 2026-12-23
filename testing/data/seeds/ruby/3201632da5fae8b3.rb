    r = Class.new(Regexp).new("")
    -> { r.send(:initialize, "") }.should.raise(TypeError)
