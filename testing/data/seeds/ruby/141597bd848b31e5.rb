        zone = Object.new
        def zone.utc_to_local(t)
          time = Time.utc(t.year, t.mon, t.day, t.hour, t.min, t.sec, t.utc_offset)
          time -= 24 * 60 * 60 # - 1 day
          Time.utc(time.year, time.mon, time.day, time.hour, time.min, time.sec, time.utc_offset)
        end

        -> {
          Time.now(in: zone)
        }.should.raise(ArgumentError, "utc_offset out of range")
