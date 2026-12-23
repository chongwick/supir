    a = Class.new

    -> { a.attached_object }.should.raise(TypeError, /is not a singleton class/)
