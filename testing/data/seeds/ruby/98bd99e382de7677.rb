  class C
    @@cv = 42
    def self.cv
      @@cv
    end
  end

  Ractor.new { C.cv }.value.to_s
