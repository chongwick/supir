  class C
    @@cv = 42
    def self.cv?
      defined?(@@cv)
    end
  end

  r = Ractor.new { C.cv? ? 'true' : 'false' }
  r.value
