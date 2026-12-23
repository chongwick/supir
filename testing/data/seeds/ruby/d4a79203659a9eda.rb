    klass = Class.new
    sub = Class.new(klass)
    a = klass.new
    b = sub.new
    message = 'initialize_copy should take same class object'
    -> { a.send(:initialize_copy, b) }.should.raise(TypeError, message)
    -> { b.send(:initialize_copy, a) }.should.raise(TypeError, message)

    -> { a.send(:initialize_copy, 1) }.should.raise(TypeError, message)
    -> { a.send(:initialize_copy, 1.0) }.should.raise(TypeError, message)
