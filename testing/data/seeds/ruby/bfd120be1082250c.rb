        zone = Object.new
        def zone.utc_to_local(time)
          time.to_i + 60*60
        end

        Time.now(in: zone).should.is_a?(Time)
        Time.now(in: zone).utc_offset.should == 60*60
