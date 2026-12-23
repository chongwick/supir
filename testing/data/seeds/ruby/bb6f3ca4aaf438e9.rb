      zone = Object.new
      def zone.utc_to_local(time)
        time
      end
      def zone.local_to_utc(time)
        time
      end

      -> {
        Time.utc(2000, 1, 1, 12, 0, 0).getlocal(zone).should.is_a?(Time)
      }.should_not.raise
