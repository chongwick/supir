    q = Thread::Queue.new
    retval = q.clear
    assert_same q, retval
