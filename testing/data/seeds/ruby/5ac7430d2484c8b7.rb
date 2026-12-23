    e = assert_raise(TypeError) do
      {**1}
    end
    assert_not_match(/\Acore#/, e.backtrace_locations[0].base_label)
