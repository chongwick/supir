  untimed = Ractor::Port.new
  th = Thread.new do
    begin
      untimed.receive
    rescue Ractor::ClosedError
      :closed
    end
  end
  Thread.pass until th.status == 'sleep'
  untimed.close
  untimed_result = th.value # before the next close, which would wake it too

  timed = Ractor::Port.new
  th2 = Thread.new do
    begin
      timed.receive(timeout: 10)
    rescue Ractor::ClosedError
      :closed
    end
  end
  Thread.pass until th2.status == 'sleep'
  timed.close

  [untimed_result, th2.value]
