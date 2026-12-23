    b = proc {|x| x + "bar" }
    class << b; attr_accessor :foo; end

    bd = b.dup
    assert_equal("foobar", bd.call("foo"))
    assert_raise(NoMethodError) { bd.foo = :foo }
    assert_raise(NoMethodError) { bd.foo }

    bc = b.clone
    assert_equal("foobar", bc.call("foo"))
    bc.foo = :foo
    assert_equal(:foo, bc.foo)

    # ifunc backed proc
    b = {foo: "bar"}.to_proc

    bd = b.dup
    assert_equal("bar", bd.call(:foo))

    bc = b.clone
    assert_equal("bar", bc.call(:foo))

    # symbol backed proc
    b = :to_s.to_proc

    bd = b.dup
    assert_equal("testing", bd.call(:testing))

    bc = b.clone
    assert_equal("testing", bc.call(:testing))
