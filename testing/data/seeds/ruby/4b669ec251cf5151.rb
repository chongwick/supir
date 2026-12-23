    bug8044 = '[ruby-core:53207] [Bug #8044]'
    o = Object.new
    def o.foo; end
    assert_equal([:foo], o.methods(false))
    class << o; prepend Module.new; end
    assert_equal([:foo], o.methods(false), bug8044)
