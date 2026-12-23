  class Ping < StandardError; end
  8.times.map do
    Ractor.new do
      m = Mutex.new
      cv = ConditionVariable.new
      finished = false
      sleeper = Thread.new do
        until finished
          begin
            Thread.handle_interrupt(Object => :never) { m.synchronize { cv.wait(m) } }
          rescue Ping
          end
        end
      end
      Thread.new do
        t_end = Time.now + 0.05
        while Time.now < t_end
          m.synchronize do
            cv.signal
            5.times { sleeper.raise(Ping) rescue nil; sleep 0.0005 }
          end
          sleep 0.002
        end
        finished = true
      end.join
      m.synchronize { cv.broadcast } until sleeper.join(0.001)
    end
  end.each(&:join)
  :ok
