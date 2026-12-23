    o = Object.new
    ary = []
    o.define_singleton_method(:to_a) {ary << :to_a; []}
    o.define_singleton_method(:to_hash) {ary << :to_hash; {}}
    o.define_singleton_method(:to_proc) {ary << :to_proc; lambda{}}

    def o.[](...) 2 end
    def o.[]=(...) end

    message = /keyword arg given in index assignment/

    assert_syntax_error(%q{o[kw: 1] += 1}, message)
    assert_syntax_error(%q{o[**o] += 1}, message)
    assert_syntax_error(%q{o[**o, &o] += 1}, message)
    assert_syntax_error(%q{o[*o, **o, &o] += 1}, message)
