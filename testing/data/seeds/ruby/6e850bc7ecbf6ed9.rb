        zone = Object.new
        def zone.utc_to_local(t)
          time = Time.new(t.year, t.mon, t.day, t.hour, t.min, t.sec, t.utc_offset)
          time += 60 * 60 # + 1 hour

          Class.new(Time).new(time.year, time.mon, time.day, time.hour, time.min, time.sec, time.utc_offset)
        end

        Time.now(in: zone).should.is_a?(Time)
        Time.now(in: zone).utc_offset.should == 3600
