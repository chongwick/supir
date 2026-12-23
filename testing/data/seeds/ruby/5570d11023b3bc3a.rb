    e = RuntimeError.new("new error")
    options_passed = nil
    e.define_singleton_method(:detailed_message) do |**options|
      options_passed = options
      "DETAILED MESSAGE"
    end

    e.full_message(foo: "bar")
    options_passed.should == { foo: "bar", highlight: Exception.to_tty? }
