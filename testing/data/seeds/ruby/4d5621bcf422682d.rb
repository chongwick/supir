    c = Class.new
    c.const_set(:FOO, "foo")
    c.deprecate_constant(:FOO)
    assert_warn(/deprecated/) do
      Warning[:deprecated] = true
      c::FOO
    end
    assert_warn(/#{c}::FOO is deprecated/) do
      Warning[:deprecated] = true
      Class.new(c)::FOO
    end
    bug12382 = '[ruby-core:75505] [Bug #12382]'
    assert_warn(/deprecated/, bug12382) do
      Warning[:deprecated] = true
      c.class_eval "FOO"
    end
    assert_warn('') do
      Warning[:deprecated] = false
      c::FOO
    end
    assert_warn('') do
      Warning[:deprecated] = false
      Class.new(c)::FOO
    end
    assert_warn(/deprecated/) do
      c.class_eval {remove_const "FOO"}
    end
