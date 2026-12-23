    h = {}
    h[:foo] = [ { bar: [ 1 ] }, [ nil, 'str' ] ]
    -> { h.dig(:foo, 0, :bar, 0, 0) }.should.raise(TypeError)
    -> { h.dig(:foo, 1, 1, 0) }.should.raise(TypeError)
