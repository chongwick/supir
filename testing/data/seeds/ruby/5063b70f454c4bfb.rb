    str = +"hello"
    str.instance_variable_set(:@x, :old_value)

    str.instance_variable_get(:@x) # populate cache

    Fiber.new {
      str.remove_instance_variable(:@x)
      str.instance_variable_set(:@x, :new_value)
    }.resume

    GC.start

    assert_equal :new_value, str.instance_variable_get(:@x)
