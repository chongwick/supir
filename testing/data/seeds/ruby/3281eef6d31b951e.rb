    q = Queue.new
    t = Thread.new { q.pop }
    begin
      Thread.pass while t.status and t.status != 'sleep'
      Thread.list.should.include?(t)
    ensure
      q << nil
      t.join
    end
