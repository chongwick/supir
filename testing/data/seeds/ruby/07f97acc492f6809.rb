      zone = Object.new
      def zone.local_to_utc(time)
        time
      end

      -> {
        Time.utc(2000, 1, 1, 12, 0, 0).getlocal(zone)
      }.should.raise(TypeError, /can't convert \w+ into an exact number/)
