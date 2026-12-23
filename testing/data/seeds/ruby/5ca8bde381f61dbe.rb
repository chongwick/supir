    buffer = IO::Buffer.new(8)
    view = buffer.slice(0, 4)
    encoding = Object.new
    encoding.define_singleton_method(:to_str) do
      view.resize(0)
      "BINARY"
    end

    buffer.locked do
      assert_raise(ArgumentError) {view.get_string(0, 4, encoding)}
      assert_predicate buffer, :locked?
    end
