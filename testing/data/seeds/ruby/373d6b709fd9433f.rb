    assert_equal "bar", Fiber.new {Fiber[:foo] = "bar"; Fiber[:foo]}.resume

    key = :"#{self.class.name}#.#{self.object_id}"
    Fiber[key] = 42
    assert_equal 42, Fiber[key]

    key = Object.new
    def key.to_str; "foo"; end
    assert_equal "Bar", Fiber.new {Fiber[key] = "Bar"; Fiber[key]}.resume
