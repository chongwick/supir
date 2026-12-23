  class Ping < StandardError; end
  8.times.map do
    Ractor.new do
      finished = false
      sleeper = Thread.new do
        until finished
          begin
            Thread.handle_interrupt(Object => :never) { Thread.stop }
          rescue Ping
          end
        end
      end
      Thread.new do
        t_end = Time.now + 0.05
        while Time.now < t_end
          5.times { sleeper.raise(Ping) rescue nil; sleep 0.0005 }
          sleeper.wakeup rescue nil
          sleep 0.002
        end
        finished = true
      end.join
      sleeper.wakeup rescue nil until sleeper.join(0.001)
    end
  end.each(&:join)
  :ok
