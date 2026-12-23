    bug9440 = '[ruby-core:59961] [Bug #9440]'
    q = Thread::Queue.new
    assert_raise(NoMethodError, bug9440) do
      q.dup
    end
