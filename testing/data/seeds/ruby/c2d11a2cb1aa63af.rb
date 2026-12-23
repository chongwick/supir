  t = Thread.new{
    loop{}
  }
  st = t.status
  t.kill
  st
