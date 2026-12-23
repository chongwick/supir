begin
    thgrp = ThreadGroup.new
    th = Thread.new{
      thgrp.add(Thread.current)
      Thread.new{sleep 1}
    }.value
    assert_equal(thgrp, th.group)
  ensure
    th.join
end
