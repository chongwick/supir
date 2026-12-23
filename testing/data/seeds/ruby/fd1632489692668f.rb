    c = class << Object.new; self; end
    assert_raise(TypeError) { c.new }
