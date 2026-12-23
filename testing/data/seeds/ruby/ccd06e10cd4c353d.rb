    bind = Module.new.module_eval(<<~'RUBY')
      _outer = :outer
      module Nested
        _inner = :inner
        :block.then { |value| binding }
      end
    RUBY

    assert_nil(bind.eval("defined?(_outer)"))
    assert_equal([:inner, :block], bind.eval("[_inner, value]"))
