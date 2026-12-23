begin
    input1, output1 = IO.pipe
    input2, output2 = IO.pipe
    input1.nonblock = false
    input2.nonblock = false
    buffer = IO::Buffer.new(2)

    thread1 = Thread.new {buffer.read(input1, 0, 1)}
    thread2 = Thread.new {buffer.read(input2, 1, 1)}

    Thread.pass until thread1.stop? && thread2.stop?

    assert_predicate buffer, :locked?

    output1.write("A")
    assert_equal 1, thread1.value

    assert_predicate thread2, :alive?
    assert_predicate buffer, :locked?
    assert_raise(IO::Buffer::LockedError) {buffer.free}

    output2.write("B")
    assert_equal 1, thread2.value

    refute_predicate buffer, :locked?
    assert_equal "AB", buffer.get_string
  ensure
    thread1&.kill&.join
    thread2&.kill&.join
    input1&.close
    output1&.close
    input2&.close
    output2&.close
    buffer&.free
end
