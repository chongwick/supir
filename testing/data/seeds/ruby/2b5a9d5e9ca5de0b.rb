    o = Object.new.freeze
    begin
      def o.x; end
    rescue => e
      e.should.is_a?(FrozenError)
      e.receiver.should.equal?(o)
    else
      raise
    end
