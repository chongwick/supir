  100.times{
    Thread.new{loop{Thread.pass}}
  }
