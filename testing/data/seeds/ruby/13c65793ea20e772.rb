    m = Module.new
    assert_raise(NameError) do
      m.instance_eval { public(:foo) }
    end
