    args = [1, 2]
    kw = {bug: true}

    def self.m(*); end
    m(*args, bug: true)
    assert_equal(2, args.length)

    proc = ->(*) { }
    proc.(*args, bug: true)
    assert_equal(2, args.length)

    def self.m2(*); end
    m2(*args, **kw)
    assert_equal(2, args.length)

    proc = ->(*) { }
    proc.(*args, **kw)
    assert_equal(2, args.length)

    def self.m3(*, **nil); end
    assert_raise(ArgumentError) { m3(*args, bug: true) }
    assert_equal(2, args.length)

    proc = ->(*, **nil) { }
    assert_raise(ArgumentError) { proc.(*args, bug: true) }
    assert_equal(2, args.length)
