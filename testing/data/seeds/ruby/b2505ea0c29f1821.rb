    q = Thread::Queue.new
    retval = q.push(1)
    assert_same q, retval
