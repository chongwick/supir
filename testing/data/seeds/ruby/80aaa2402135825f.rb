    assert_raise(ThreadError) do
      Thread.current.join
    end
