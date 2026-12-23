begin
    q = Thread::SizedQueue.new(1)

    q << 1
    assert_equal 1, q.size

    t1 = Thread.new { q.push(2, timeout: 1) }
    assert_equal t1, t1.join(2)
    assert_nil t1.value

    t2 = Thread.new { q.push(2, timeout: 0.1) }
    assert_equal t2, t2.join(1)
    assert_nil t2.value
  ensure
    t1&.kill&.join
    t2&.kill&.join
end
