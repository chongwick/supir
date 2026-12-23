    q = Thread::SizedQueue.new 1
    t = Thread.new{ q.pop }
    q.close
    assert_nil t.value
