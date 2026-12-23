    x = eval(<<-EOS)
      class ToS\u{3042}
        new.to_s
      end
    EOS
    assert_match(/\bToS\u{3042}:/, x)

    name = "X".freeze
    x = Object.new
    class<<x;self;end.class_eval {define_method(:to_s) {name}}
    assert_same(name, x.to_s)
    assert_equal("X", [x].join(""))
