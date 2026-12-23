  class C
    @@cv = 'str'
    def self.cv=(v)
      @@cv = v
    end
  end

  r = Ractor.new do
    C.cv = 'new'
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
