  class C
    @@cv = 'shareable'.freeze
    def self.cv
      @@cv
    end
  end

  Ractor.new { C.cv }.value
