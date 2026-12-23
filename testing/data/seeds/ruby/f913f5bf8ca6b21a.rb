      t = Time.now.getgm
      Time.at(t).should.utc?
