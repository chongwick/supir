      time = Time.now
      time.freeze
      time.localtime.should.equal?(time)
