  th = Thread.new {sleep 0.2}
  th.join(0.1)
  th.join
