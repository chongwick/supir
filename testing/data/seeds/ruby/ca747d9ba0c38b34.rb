  t = Thread.new{
  }
  t.kill
  sleep 0.1
  t.status
