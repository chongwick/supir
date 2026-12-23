    2.times do
      t = Thread.new {
        cur = Thread.current
        Fiber.new {
          Thread.current
        }.resume.should.equal? cur
        cur
      }
      t.value.should.equal? t
    end
