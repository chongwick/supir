    e = RuntimeError.new("message")
    opt_ = nil
    e.define_singleton_method(:detailed_message) do |**opt|
      opt_ = opt
      "BOO!"
    end
    assert_match("BOO!", e.full_message.lines.first)
    assert_equal({ highlight: Exception.to_tty? }, opt_)
