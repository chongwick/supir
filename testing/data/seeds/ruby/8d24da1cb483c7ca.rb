    thread = Thread.new { "hello" }.join
    thread.to_s.should.include?("Thread")
