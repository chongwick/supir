    12.times.map do
      Ractor.new do
        100.times do
          r, w = IO.pipe
          ths = 8.times.map { Thread.new { r.read rescue nil } }
          Thread.pass until ths.all? { it.status == "sleep" }
          r.close
          ths.each(&:join)
          w.close
        end
      end
    end.each(&:join)
    :ok
