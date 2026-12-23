    buf = "x" * 10_000
    o = Object.new
    o.define_singleton_method(:to_int) { buf.clear; 1 }
    [o, 42].pack("R R", buffer: buf)
    assert_equal "\x01\x2A".b, buf

    buf = "x" * 10_000
    o = Object.new
    o.define_singleton_method(:to_int) { buf.clear; -2 }
    [o].pack("r", buffer: buf)
    assert_equal "\x7E".b, buf
