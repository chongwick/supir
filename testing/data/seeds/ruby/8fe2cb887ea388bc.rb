    assert_raise(TypeError) do
      1.instance_eval do
        undef to_s
      end
    end
