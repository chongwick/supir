      zone = Object.new
      def zone.local_to_utc(time)
        time
      end

      -> {
        Time.now(in: zone)
      }.should.raise(TypeError, /can't convert Object into an exact number/)
