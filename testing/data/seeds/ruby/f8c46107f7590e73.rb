    q = Thread::SizedQueue.new(1)
    retval = q.clear
    assert_same q, retval
