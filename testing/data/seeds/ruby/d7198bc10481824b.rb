  class C
    @@cv = +'made shareable'
    Ractor.make_shareable(@@cv)
    def self.cv
      @@cv
    end
  end

  Ractor.new { C.cv }.value
