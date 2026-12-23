      zone = Object.new
      def zone.utc_to_local(time)
        time
      end

      Time.now(in: zone).should.is_a?(Time)
