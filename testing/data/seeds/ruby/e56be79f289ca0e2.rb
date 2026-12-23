    q = Thread::SizedQueue.new(1)
    retval = q.push(1)
    assert_same q, retval
