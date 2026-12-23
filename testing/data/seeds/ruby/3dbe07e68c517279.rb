begin
    input, output = IO.pipe
    input.nonblock = true
    output.write("abc")

    buffer = IO::Buffer.new(5)
    assert_equal 3, buffer.read(input, 0, 5)
    assert_equal "abc", buffer.get_string(0, 3)
  ensure
    input&.close
    output&.close
end
