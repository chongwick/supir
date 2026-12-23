    IO::Buffer.string(8) do |buffer|
      buffer.should_not.internal?
      buffer.should_not.mapped?
      buffer.should.external?

      buffer.should_not.empty?
      buffer.should_not.null?

      buffer.should_not.shared?
      buffer.should_not.private?
      buffer.should_not.readonly?

      buffer.should_not.locked?
      buffer.should.valid?
    end
