    assert_valid_syntax("def foo(var = defined?(var)) var end")
    assert_valid_syntax("def foo(var = var) var end")
    assert_valid_syntax("def foo(var = bar(var)) var end")
    assert_valid_syntax("def foo(var = bar {var}) var end")
    assert_valid_syntax("def foo(var = (def bar;end; var)) var end")
    assert_valid_syntax("def foo(var = (def self.bar;end; var)) var end")
    assert_valid_syntax("def foo(var = (1 in ^var)); end")

    o = Object.new
    assert_warn("") do
      o.instance_eval("def foo(var = bar {|var| var}) var end")
    end

    o = Object.new
    assert_warn("") do
      o.instance_eval("def foo(var = bar {| | var}) var end")
    end

    o = Object.new
    assert_warn("") do
      o.instance_eval("def foo(var = bar {|| var}) var end")
    end

    o = Object.new
    assert_warn("") do
      o.instance_eval("def foo(var = def bar(var) var; end) var end")
    end

    o = Object.new
    assert_warn("") do
      o.instance_eval("proc {|var = 1| var}")
    end

    o = Object.new
    assert_nil(o.instance_eval("def foo(bar: bar) = bar; foo"))
