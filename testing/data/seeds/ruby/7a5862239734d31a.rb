    klass = Class.new
    o = klass.new

    o.instance_exec do
      eval %{
        def foo
          :foo_result
        end
      }
    end

    assert_respond_to o, :foo
    refute_respond_to klass, :foo
    refute_respond_to klass.new, :foo

    assert_equal :foo_result, o.foo
