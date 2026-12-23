    assert_equal("#<Exception: Exception>", Exception.new.inspect)

    e = Class.new(Exception)
    e.class_eval do
      def to_s; ""; end
    end
    assert_equal(e.inspect, e.new.inspect)

    # https://bugs.ruby-lang.org/issues/18170#note-13
    assert_equal('#<Exception:"foo\nbar">', Exception.new("foo\nbar").inspect)
    assert_equal('#<Exception: foo bar>', Exception.new("foo bar").inspect)
    assert_equal('#<Exception: foo\bar>', Exception.new("foo\\bar").inspect)
    assert_equal('#<Exception: "foo\nbar">', Exception.new('"foo\nbar"').inspect)
