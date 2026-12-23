begin
    buffer = IO::Buffer.for("test")

    assert_raise(RuntimeError, "stop") do
      buffer.advance(2)
      raise "stop"
    end

    assert_equal "st", buffer.get_string
  ensure
    buffer&.free unless buffer&.null?
end
