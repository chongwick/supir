        zone = Object.new
        def zone.utc_to_local(t)
          time = Time.new(t.year, t.mon, t.day, t.hour, t.min, t.sec, t.utc_offset)
          time + 60 * 60 # + 1 hour
        end

        Time.now(in: zone).should.is_a?(Time)
        Time.now(in: zone).utc_offset.should == 3600
