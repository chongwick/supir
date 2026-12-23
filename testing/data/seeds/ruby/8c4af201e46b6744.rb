    [false, true].each do |sliced|
      buffer = IO::Buffer.new(8)
      previous = nil
      begin
        buffer.set_string("original")
        view = sliced ? buffer.slice(0, 4) : buffer
        encoding = Object.new
        encoding.define_singleton_method(:to_str) do
          # Retain the old allocation so a stale read is observable without
          # accessing released storage. The new allocation cannot overlap it.
          previous = buffer.transfer
          buffer.resize(8)
          buffer.set_string("replaced")
          "BINARY"
        end

        assert_equal "repl", view.get_string(0, 4, encoding)
        assert_equal "original", previous.get_string
        assert_equal "replaced", buffer.get_string
        refute_predicate buffer, :locked?
      ensure
        previous&.free
        buffer.free
      end
    end
